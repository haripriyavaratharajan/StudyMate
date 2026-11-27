import Subject from '../models/Subject.js';

export const getSubjects = async (req, res) => {
  try {
    let subjects = await Subject.find({ user: req.user._id }).sort({ createdAt: -1 });

    // Pre-populate realistic subjects if empty to ensure the student has immediate rich workspace
    if (subjects.length === 0) {
      const defaultSubjects = [
        {
          user: req.user._id,
          code: 'CS501',
          name: 'Design & Analysis of Algorithms',
          department: 'Computer Science & Engineering',
          semester: 'Semester 5',
          examDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
          units: [
            {
              unitNumber: 1,
              title: 'Asymptotic Analysis & Divide-and-Conquer',
              topics: [
                { topicName: 'Big-O, Omega, and Theta Notations', completed: true, masteryScore: 90 },
                { topicName: 'Recurrence Relations & Master Theorem', completed: true, masteryScore: 85 },
                { topicName: 'Merge Sort and Quick Sort Complexity', completed: false, masteryScore: 60 },
              ],
            },
            {
              unitNumber: 2,
              title: 'Dynamic Programming & Greedy Techniques',
              topics: [
                { topicName: '0/1 Knapsack Problem', completed: false, masteryScore: 50 },
                { topicName: 'Longest Common Subsequence (LCS)', completed: false, masteryScore: 45 },
                { topicName: 'Huffman Coding & Greedy Choice', completed: true, masteryScore: 80 },
              ],
            },
            {
              unitNumber: 3,
              title: 'Graph Algorithms & Flow Networks',
              topics: [
                { topicName: 'Dijkstra and Bellman-Ford Algorithms', completed: false, masteryScore: 40 },
                { topicName: 'Minimum Spanning Trees (Prim & Kruskal)', completed: true, masteryScore: 75 },
              ],
            },
          ],
        },
        {
          user: req.user._id,
          code: 'CS502',
          name: 'Operating Systems & Concurrency',
          department: 'Computer Science & Engineering',
          semester: 'Semester 5',
          examDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000),
          units: [
            {
              unitNumber: 1,
              title: 'Processes & Threads',
              topics: [
                { topicName: 'Process State Transitions', completed: true, masteryScore: 92 },
                { topicName: 'CPU Scheduling Algorithms', completed: true, masteryScore: 88 },
              ],
            },
            {
              unitNumber: 2,
              title: 'Memory Management & Virtual Memory',
              topics: [
                { topicName: 'Paging & Segmentation', completed: false, masteryScore: 65 },
                { topicName: 'Page Replacement Algorithms (LRU, FIFO, Optimal)', completed: false, masteryScore: 55 },
              ],
            },
          ],
        },
        {
          user: req.user._id,
          code: 'CS503',
          name: 'Database Management Systems',
          department: 'Computer Science & Engineering',
          semester: 'Semester 5',
          examDate: new Date(Date.now() + 24 * 24 * 60 * 60 * 1000),
          units: [
            {
              unitNumber: 1,
              title: 'Relational Model & Normalization',
              topics: [
                { topicName: 'ER Diagrams and Relational Algebra', completed: true, masteryScore: 95 },
                { topicName: 'Functional Dependencies & Normal Forms (1NF to BCNF)', completed: true, masteryScore: 84 },
              ],
            },
          ],
        },
      ];
      subjects = await Subject.insertMany(defaultSubjects);
    }

    res.json({ success: true, count: subjects.length, data: subjects });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createSubject = async (req, res) => {
  try {
    const { code, name, department, semester, examDate, units } = req.body;

    if (!code || !name) {
      return res.status(400).json({ success: false, error: 'Subject code and name are required.' });
    }

    const subject = await Subject.create({
      user: req.user._id,
      code,
      name,
      department: department || 'General Engineering',
      semester: semester || 'Semester 5',
      examDate: examDate ? new Date(examDate) : null,
      units: units || [],
    });

    res.status(201).json({ success: true, data: subject });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateSubject = async (req, res) => {
  try {
    let subject = await Subject.findOne({ _id: req.params.id, user: req.user._id });
    if (!subject) {
      return res.status(404).json({ success: false, error: 'Subject not found' });
    }

    subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, data: subject });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!subject) {
      return res.status(404).json({ success: false, error: 'Subject not found' });
    }
    res.json({ success: true, message: 'Subject removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
