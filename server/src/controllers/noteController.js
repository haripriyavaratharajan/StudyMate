import path from 'path';
import fs from 'fs/promises';
import Document from '../models/Document.js';
import DocumentChunk from '../models/DocumentChunk.js';
import { documentParserService } from '../services/documentParserService.js';
import { ragService } from '../services/ragService.js';

export const uploadNote = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No file uploaded.' });
    }

    const { subjectName = 'General Academics', unitNumber = 1, title } = req.body;
    const file = req.file;
    const ext = path.extname(file.originalname).replace('.', '').toLowerCase();

    const noteDoc = await Document.create({
      user: req.user._id,
      title: title || file.originalname.replace(/\.[^/.]+$/, ''),
      originalName: file.originalname,
      fileType: ext,
      filePath: file.path,
      fileSize: file.size,
      subjectName,
      unitNumber: Number(unitNumber) || 1,
      status: 'processing',
    });

    // Parse document asynchronously to protect response latency
    (async () => {
      try {
        const { text, pageCount } = await documentParserService.extractText(file.path, ext);
        const chunks = documentParserService.splitIntoChunks(text, 500, 50);

        const chunkDocs = [];
        for (let i = 0; i < chunks.length; i++) {
          const chunk = chunks[i];
          const embedding = await ragService.getEmbedding(chunk.text);

          chunkDocs.push({
            document: noteDoc._id,
            user: req.user._id,
            subjectName,
            unitNumber: Number(unitNumber) || 1,
            fileName: file.originalname,
            chunkIndex: i,
            text: chunk.text,
            pageNumber: chunk.pageNumber,
            embedding,
          });
        }

        if (chunkDocs.length > 0) {
          await DocumentChunk.insertMany(chunkDocs);
        }

        noteDoc.status = 'indexed';
        noteDoc.chunkCount = chunkDocs.length;
        noteDoc.pageCount = pageCount || 1;
        noteDoc.extractedSummary = text.slice(0, 300) + '...';
        await noteDoc.save();
      } catch (parseError) {
        console.error('[Note Processing Error]', parseError.message);
        noteDoc.status = 'error';
        noteDoc.errorMessage = parseError.message;
        await noteDoc.save();
      }
    })();

    res.status(201).json({
      success: true,
      data: noteDoc,
      message: 'Note uploaded and scheduled for local AI indexing.',
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getNotes = async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.subject && req.query.subject !== 'All Subjects') {
      filter.subjectName = req.query.subject;
    }

    let notes = await Document.find(filter).sort({ createdAt: -1 });

    // Seed realistic notes if empty so user has immediate materials to test
    if (notes.length === 0 && (!req.query.subject || req.query.subject === 'All Subjects')) {
      const sampleNotes = [
        {
          user: req.user._id,
          title: 'Algorithms Unit 2: Dynamic Programming & Greedy',
          originalName: 'CS501_Algorithms_Unit2.pdf',
          fileType: 'pdf',
          filePath: 'uploads/demo-algorithms.pdf',
          fileSize: 2450000,
          subjectName: 'Design & Analysis of Algorithms',
          unitNumber: 2,
          status: 'indexed',
          chunkCount: 18,
          pageCount: 34,
          extractedSummary: 'Covers 0/1 Knapsack, optimal substructure, overlapping subproblems, memoization vs tabulation.',
        },
        {
          user: req.user._id,
          title: 'OS Lecture Slides: Virtual Memory & Paging',
          originalName: 'OS_Virtual_Memory_Lecture.pptx',
          fileType: 'pptx',
          filePath: 'uploads/demo-os.pptx',
          fileSize: 3850000,
          subjectName: 'Operating Systems & Concurrency',
          unitNumber: 2,
          status: 'indexed',
          chunkCount: 14,
          pageCount: 28,
          extractedSummary: 'Detailed slides on Page Replacement Algorithms, LRU, FIFO, Belady anomaly, working set model.',
        },
        {
          user: req.user._id,
          title: 'DBMS Normalization & Relational Algebra Guide',
          originalName: 'DBMS_Normalization_Guide.docx',
          fileType: 'docx',
          filePath: 'uploads/demo-dbms.docx',
          fileSize: 1200000,
          subjectName: 'Database Management Systems',
          unitNumber: 1,
          status: 'indexed',
          chunkCount: 12,
          pageCount: 16,
          extractedSummary: 'Functional dependencies, 1NF, 2NF, 3NF, BCNF proofs, lossless join decomposition.',
        },
      ];
      notes = await Document.insertMany(sampleNotes);
    }

    res.json({ success: true, count: notes.length, data: notes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Document.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) {
      return res.status(404).json({ success: false, error: 'Document not found' });
    }

    // Delete associated vector chunks
    await DocumentChunk.deleteMany({ document: note._id });
    await Document.findByIdAndDelete(note._id);

    try {
      await fs.unlink(note.filePath);
    } catch (err) {
      // Non-critical if file was demo or removed
    }

    res.json({ success: true, message: 'Document and its vector index deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const searchNotesRAG = async (req, res) => {
  try {
    const { query, subjectName } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, error: 'Search query is required.' });
    }

    const relevantChunks = await ragService.searchRelevantChunks({
      query,
      userId: req.user._id,
      subjectName,
      limit: 4,
    });

    res.json({
      success: true,
      count: relevantChunks.length,
      data: relevantChunks,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
