import TeachingSession from '../models/TeachingSession.js';
import Subject from '../models/Subject.js';
import { ollamaService } from '../services/ollamaService.js';

export const startTeaching = async (req, res) => {
  try {
    const { subjectName, unitNumber = 1 } = req.body;

    if (!subjectName) {
      return res.status(400).json({ success: false, error: 'Subject name is required.' });
    }

    // Try to find syllabus topics from Subject model
    let topics = [];
    const subject = await Subject.findOne({ name: subjectName, user: req.user._id });
    if (subject) {
      const unit = subject.units.find((u) => u.unitNumber === Number(unitNumber));
      if (unit && unit.topics) {
        topics = unit.topics.map((t) => ({ title: t.topicName, status: 'pending' }));
      }
    }

    // Fallback if no pre-saved syllabus topics
    if (topics.length === 0) {
      topics = [
        { title: `${subjectName} - Foundational Principles & Core Model`, status: 'pending' },
        { title: `${subjectName} - Key Mathematical Formulation / Logic`, status: 'pending' },
        { title: `${subjectName} - Real-World Applications & Edge Cases`, status: 'pending' },
        { title: `${subjectName} - University Exam Question Patterns`, status: 'pending' },
      ];
    }

    topics[0].status = 'current';

    // Generate first pedagogical step with Ollama
    const firstTopic = topics[0].title;
    const prompt = `You are Study Mate in Socratic Teaching Mode.
Subject: ${subjectName}
Unit: ${unitNumber}
Topic: ${firstTopic}

TASK:
1. Explain this topic clearly and concisely in friendly language.
2. Provide a concrete, memorable real-world analogy.
3. Formulate one short comprehension check question (a quick test of understanding).

FORMAT YOUR OUTPUT EXACTLY AS A VALID JSON OBJECT:
{
  "explanation": "concise explanation here...",
  "example": "real-world analogy here...",
  "checkQuestion": "short question to test the student..."
}`;

    let parsedContent;
    try {
      const response = await ollamaService.generateChat({
        messages: [{ role: 'user', content: prompt }],
        difficulty: 'standard',
        subject: subjectName,
      });

      const match = response.content.match(/\{[\s\S]*\}/);
      if (match) {
        parsedContent = JSON.parse(match[0]);
      } else {
        throw new Error('Could not parse JSON');
      }
    } catch (e) {
      parsedContent = {
        explanation: `In ${subjectName}, understanding ${firstTopic} provides the core framework for analyzing performance and trade-offs.`,
        example: `Think of this like optimizing fuel efficiency in a vehicle: every engineering choice involves balancing speed against resource cost.`,
        checkQuestion: `In your own words, what is the primary benefit of mastering this concept?`,
      };
    }

    const session = await TeachingSession.create({
      user: req.user._id,
      subjectName,
      unitNumber: Number(unitNumber),
      unitTitle: `Unit ${unitNumber}: Core Concepts`,
      topicsList: topics,
      currentTopicIndex: 0,
      status: 'in_progress',
      steps: [
        {
          topicTitle: firstTopic,
          explanation: parsedContent.explanation,
          example: parsedContent.example,
          checkQuestion: parsedContent.checkQuestion,
        },
      ],
    });

    res.status(201).json({ success: true, data: session });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const respondToCheck = async (req, res) => {
  try {
    const { sessionId, answer, action = 'submit_answer' } = req.body;

    const session = await TeachingSession.findOne({ _id: sessionId, user: req.user._id });
    if (!session) {
      return res.status(404).json({ success: false, error: 'Teaching session not found.' });
    }

    const currentStep = session.steps[session.steps.length - 1];
    const currentTopic = session.topicsList[session.currentTopicIndex]?.title || 'Current Topic';

    // Handle student custom control action (simplify, more_detail, another_example, skip)
    if (action === 'simplify' || action === 'more_detail' || action === 'another_example') {
      const actionPrompts = {
        simplify: `Explain ${currentTopic} even more simply using high-school level words and a very everyday analogy.`,
        more_detail: `Provide an in-depth, rigorous theoretical explanation of ${currentTopic} with technical formulation.`,
        another_example: `Give a completely different, tangible industry example of ${currentTopic}.`,
      };

      const response = await ollamaService.generateChat({
        messages: [{ role: 'user', content: actionPrompts[action] }],
        difficulty: action === 'simplify' ? 'simple' : 'in-depth',
        subject: session.subjectName,
      });

      currentStep.explanation += `\n\n**${action.toUpperCase().replace('_', ' ')}:**\n` + response.content;
      await session.save();

      return res.json({ success: true, data: session, message: 'Clarification added.' });
    }

    if (action === 'skip') {
      session.topicsList[session.currentTopicIndex].status = 'skipped';
      session.currentTopicIndex += 1;

      if (session.currentTopicIndex >= session.topicsList.length) {
        session.status = 'completed';
        await session.save();
        return res.json({ success: true, data: session, message: 'You have reached the end of this unit!' });
      }

      session.topicsList[session.currentTopicIndex].status = 'current';
      // Load next topic
      const nextTopic = session.topicsList[session.currentTopicIndex].title;
      session.steps.push({
        topicTitle: nextTopic,
        explanation: `Let's move directly to **${nextTopic}**. Here is how it functions in ${session.subjectName}.`,
        example: `Consider how this builds upon earlier syllabus modules.`,
        checkQuestion: `Are you ready to dive deeper, or would you like a quick overview question?`,
      });
      await session.save();

      return res.json({ success: true, data: session });
    }

    // Default: Evaluate student's answer
    const evalPrompt = `You are evaluating a student's answer in Socratic Teaching Mode.
Topic: ${currentTopic}
Question Asked: ${currentStep.checkQuestion}
Student Answer: "${answer}"

TASK:
Evaluate if the student has understood the concept.
Output a JSON object:
{
  "isUnderstood": true or false,
  "feedback": "2-sentence encouraging feedback explaining why it is correct or gently clarifying any misconception."
}`;

    let evalResult = { isUnderstood: true, feedback: 'Great job! You grasped the core concept accurately.' };
    try {
      const evalResponse = await ollamaService.generateChat({
        messages: [{ role: 'user', content: evalPrompt }],
        difficulty: 'standard',
        subject: session.subjectName,
      });
      const match = evalResponse.content.match(/\{[\s\S]*\}/);
      if (match) evalResult = JSON.parse(match[0]);
    } catch (e) {}

    currentStep.studentResponse = answer;
    currentStep.evaluationFeedback = evalResult.feedback;
    currentStep.isUnderstood = evalResult.isUnderstood;

    if (evalResult.isUnderstood) {
      session.topicsList[session.currentTopicIndex].status = 'completed';
      session.currentTopicIndex += 1;

      if (session.currentTopicIndex >= session.topicsList.length) {
        session.status = 'completed';
      } else {
        session.topicsList[session.currentTopicIndex].status = 'current';
        const nextTopic = session.topicsList[session.currentTopicIndex].title;

        // Automatically prepare next topic step
        session.steps.push({
          topicTitle: nextTopic,
          explanation: `Excellent progress! Next up in this unit is **${nextTopic}**. This topic extends our previous discussion by introducing specialized methods.`,
          example: `In real-world engineering, this is used to prevent bottlenecks and ensure stability.`,
          checkQuestion: `What primary challenge does ${nextTopic} solve?`,
        });
      }
    }

    await session.save();
    res.json({ success: true, data: session });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getTeachingSession = async (req, res) => {
  try {
    const session = await TeachingSession.findOne({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json({ success: true, data: session });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
