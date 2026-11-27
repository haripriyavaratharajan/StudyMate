import Flashcard from '../models/Flashcard.js';
import { ollamaService } from '../services/ollamaService.js';

export const getFlashcards = async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.subject && req.query.subject !== 'All Subjects') {
      filter.subjectName = req.query.subject;
    }

    let cards = await Flashcard.find(filter).sort({ nextReviewDate: 1 });

    // Seed realistic starter cards if empty
    if (cards.length === 0 && (!req.query.subject || req.query.subject === 'All Subjects')) {
      const sampleCards = [
        {
          user: req.user._id,
          subjectName: 'Design & Analysis of Algorithms',
          topic: 'Asymptotic Analysis',
          front: 'What does Big-O notation formally represent in algorithm analysis?',
          back: 'Big-O represents an asymptotic upper bound: f(n) = O(g(n)) means there exist positive constants c and n0 such that 0 <= f(n) <= c*g(n) for all n >= n0.',
          confidence: 'know_it',
          intervalDays: 4,
          nextReviewDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        },
        {
          user: req.user._id,
          subjectName: 'Design & Analysis of Algorithms',
          topic: 'Dynamic Programming',
          front: 'What are the two essential properties required to apply Dynamic Programming?',
          back: '1. Optimal Substructure (an optimal solution contains optimal solutions to subproblems).\n2. Overlapping Subproblems (subproblems recur multiple times rather than generating new subproblems).',
          confidence: 'need_revision',
          intervalDays: 1,
          nextReviewDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
        },
        {
          user: req.user._id,
          subjectName: 'Operating Systems & Concurrency',
          topic: 'Deadlock Detection',
          front: 'What are the four Coffman conditions necessary for a Deadlock to occur?',
          back: '1. Mutual Exclusion\n2. Hold and Wait\n3. No Preemption\n4. Circular Wait',
          confidence: 'difficult',
          intervalDays: 1,
          nextReviewDate: new Date(),
        },
        {
          user: req.user._id,
          subjectName: 'Database Management Systems',
          topic: 'Normalization',
          front: 'State the strict condition required for Boyce-Codd Normal Form (BCNF).',
          back: 'A table is in BCNF if and only if for every non-trivial functional dependency X -> Y, X is a superkey.',
          confidence: 'unrated',
          intervalDays: 1,
          nextReviewDate: new Date(),
        },
      ];
      cards = await Flashcard.insertMany(sampleCards);
    }

    res.json({ success: true, count: cards.length, data: cards });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const generateFlashcards = async (req, res) => {
  try {
    const { subjectName = 'General Academics', topic = 'Core Concepts', count = 4 } = req.body;

    const prompt = `Generate ${count} high-yield revision flashcards for university examinations.
Subject: ${subjectName}
Topic: ${topic}

OUTPUT FORMAT: Return ONLY a valid JSON object matching:
{
  "cards": [
    {
      "front": "Clear question or term definition...",
      "back": "Precise, memorable answer or theorem..."
    }
  ]
}`;

    let parsedCards = [];
    try {
      const response = await ollamaService.generateChat({
        messages: [{ role: 'user', content: prompt }],
        difficulty: 'standard',
        subject: subjectName,
      });

      const match = response.content.match(/\{[\s\S]*\}/);
      if (match) {
        const parsed = JSON.parse(match[0]);
        parsedCards = parsed.cards || [];
      }
    } catch (e) {}

    if (parsedCards.length === 0) {
      parsedCards = [
        {
          front: `Define ${topic} in one concise sentence.`,
          back: `${topic} is a core principle in ${subjectName} providing systematic formulation for system optimization.`,
        },
      ];
    }

    const createdDocs = await Flashcard.insertMany(
      parsedCards.map((c) => ({
        user: req.user._id,
        subjectName,
        topic,
        front: c.front,
        back: c.back,
        confidence: 'unrated',
      }))
    );

    res.status(201).json({ success: true, count: createdDocs.length, data: createdDocs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const reviewFlashcard = async (req, res) => {
  try {
    const { confidence } = req.body; // 'know_it' | 'need_revision' | 'difficult'
    const card = await Flashcard.findOne({ _id: req.params.id, user: req.user._id });

    if (!card) {
      return res.status(404).json({ success: false, error: 'Flashcard not found' });
    }

    card.confidence = confidence;
    card.reviewCount += 1;

    // Spaced repetition interval adjustment
    if (confidence === 'know_it') {
      card.intervalDays = Math.min(card.intervalDays * 2 + 1, 30);
    } else if (confidence === 'need_revision') {
      card.intervalDays = 2;
    } else {
      card.intervalDays = 1; // repeat tomorrow
    }

    card.nextReviewDate = new Date(Date.now() + card.intervalDays * 24 * 60 * 60 * 1000);
    await card.save();

    res.json({ success: true, data: card });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
