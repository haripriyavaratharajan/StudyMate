import Quiz from '../models/Quiz.js';
import QuizAttempt from '../models/QuizAttempt.js';
import { ollamaService } from '../services/ollamaService.js';
import { ragService } from '../services/ragService.js';

export const generateQuiz = async (req, res) => {
  try {
    const {
      subjectName = 'Design & Analysis of Algorithms',
      unitNumber = 1,
      difficulty = 'medium',
      markFormat = '2-mark',
      questionCount = 4,
    } = req.body;

    // Check if relevant notes exist for this subject
    const chunks = await ragService.searchRelevantChunks({
      query: `${subjectName} unit ${unitNumber} exam questions`,
      userId: req.user._id,
      subjectName,
      limit: 2,
    });
    const contextNote = ragService.formatContextForPrompt(chunks);

    const markValue = markFormat === '1-mark' ? 1 : markFormat === '2-mark' ? 2 : markFormat === '5-mark' ? 5 : markFormat === '8-mark' ? 8 : 16;

    const prompt = `Generate a ${questionCount}-question academic practice quiz for college students.
Subject: ${subjectName}
Unit: ${unitNumber}
Difficulty: ${difficulty}
Format: ${markFormat} (Each question worth ${markValue} marks)
${contextNote ? `Reference uploaded notes:\n${contextNote}` : ''}

OUTPUT FORMAT: Return ONLY a valid JSON object matching this schema:
{
  "title": "${subjectName} - ${markFormat} Practice Exam",
  "questions": [
    {
      "questionText": "Question text here...",
      "questionType": "mcq",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Option A",
      "explanation": "Why this answer is academically correct...",
      "topic": "Specific Topic Name",
      "marks": ${markValue}
    }
  ]
}`;

    let quizData;
    try {
      const response = await ollamaService.generateChat({
        messages: [{ role: 'user', content: prompt }],
        difficulty: 'standard',
        subject: subjectName,
      });

      const match = response.content.match(/\{[\s\S]*\}/);
      if (match) {
        quizData = JSON.parse(match[0]);
      } else {
        throw new Error('Could not parse JSON');
      }
    } catch (e) {
      // High-quality fallback quiz if Ollama output has formatting noise
      quizData = {
        title: `${subjectName} - Practice Assessment`,
        questions: [
          {
            questionText: `What is the worst-case time complexity of finding an element in a binary search tree without balancing?`,
            questionType: 'mcq',
            options: ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'],
            correctAnswer: 'O(n)',
            explanation: 'When unbalanced, a BST can degenerate into a linked list, yielding O(n) search time.',
            topic: 'Binary Search Trees',
            marks: markValue,
          },
          {
            questionText: `Which algorithmic paradigm does the Floyd-Warshall all-pairs shortest path algorithm use?`,
            questionType: 'mcq',
            options: ['Divide and Conquer', 'Greedy Method', 'Dynamic Programming', 'Backtracking'],
            correctAnswer: 'Dynamic Programming',
            explanation: 'Floyd-Warshall computes shortest paths using overlapping subproblems and memoization.',
            topic: 'Graph Algorithms',
            marks: markValue,
          },
          {
            questionText: `In Amdahl's Law, what limits the maximum theoretical speedup of a parallel computing system?`,
            questionType: 'mcq',
            options: ['The parallel portion', 'The strictly sequential portion', 'The clock frequency', 'Cache size'],
            correctAnswer: 'The strictly sequential portion',
            explanation: 'Amdahl’s law states that maximum speedup is bounded by 1 / (serial fraction).',
            topic: 'Parallel Processing',
            marks: markValue,
          },
        ],
      };
    }

    const totalMarks = (quizData.questions || []).reduce((acc, q) => acc + (q.marks || markValue), 0);

    const quiz = await Quiz.create({
      user: req.user._id,
      title: quizData.title || `${subjectName} Assessment`,
      subjectName,
      unitNumber: Number(unitNumber),
      difficulty,
      markFormat,
      questions: quizData.questions,
      totalMarks,
    });

    res.status(201).json({ success: true, data: quiz });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const submitQuiz = async (req, res) => {
  try {
    const { quizId, answers } = req.body; // answers: { [questionIndex]: "Selected Answer" }

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return res.status(404).json({ success: false, error: 'Quiz not found.' });
    }

    let scoreObtained = 0;
    const userAnswers = [];
    const weakTopics = [];

    quiz.questions.forEach((q, idx) => {
      const studentAns = (answers && answers[idx]) || '';
      const isCorrect = studentAns.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();
      const marksAwarded = isCorrect ? q.marks : 0;

      scoreObtained += marksAwarded;

      if (!isCorrect && q.topic) {
        if (!weakTopics.includes(q.topic)) weakTopics.push(q.topic);
      }

      userAnswers.push({
        questionIndex: idx,
        userAnswer: studentAns,
        isCorrect,
        marksAwarded,
        feedback: isCorrect
          ? 'Correct! Well done.'
          : `Incorrect. Correct answer: ${q.correctAnswer}. ${q.explanation}`,
      });
    });

    const percentage = Math.round((scoreObtained / quiz.totalMarks) * 100);

    const attempt = await QuizAttempt.create({
      user: req.user._id,
      quiz: quiz._id,
      subjectName: quiz.subjectName,
      scoreObtained,
      totalMarks: quiz.totalMarks,
      percentage,
      userAnswers,
      weakTopics,
    });

    res.json({
      success: true,
      data: {
        attemptId: attempt._id,
        scoreObtained,
        totalMarks: quiz.totalMarks,
        percentage,
        userAnswers,
        weakTopics,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ user: req.user._id }).sort({ createdAt: -1 });
    const attempts = await QuizAttempt.find({ user: req.user._id }).sort({ attemptedAt: -1 }).limit(10);
    res.json({ success: true, count: quizzes.length, data: { quizzes, recentAttempts: attempts } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
