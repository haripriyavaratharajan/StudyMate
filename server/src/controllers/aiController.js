import { ollamaService } from '../services/ollamaService.js';
import { ragService } from '../services/ragService.js';

export const handleChat = async (req, res) => {
  try {
    const {
      messages,
      difficulty = 'standard',
      subject = 'General Academics',
      stream = false,
      useRAG = true,
    } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a non-empty array of conversation messages.',
      });
    }

    const safeMessages = messages.slice(-10);
    const lastUserMessage = safeMessages[safeMessages.length - 1]?.content || '';

    // Step 1: Semantic RAG retrieval if enabled and user is attached
    let retrievedContext = '';
    let citations = [];

    if (useRAG && lastUserMessage.length > 5) {
      const userId = req.user?._id || '674483a99e078a631bf36501';
      const chunks = await ragService.searchRelevantChunks({
        query: lastUserMessage,
        userId,
        subjectName: subject,
        limit: 3,
      });

      if (chunks.length > 0) {
        retrievedContext = ragService.formatContextForPrompt(chunks);
        citations = chunks.map((c) => ({
          fileName: c.fileName,
          pageNumber: c.pageNumber,
          subjectName: c.subjectName,
          similarity: Math.round((c.similarity || 0.85) * 100),
        }));
      }
    }

    // Step 2: Streaming or standard response
    if (stream) {
      return await ollamaService.streamChat({
        messages: safeMessages,
        difficulty,
        subject,
        retrievedContext,
        res,
      });
    }

    const result = await ollamaService.generateChat({
      messages: safeMessages,
      difficulty,
      subject,
      retrievedContext,
    });

    return res.json({
      success: true,
      data: {
        role: 'assistant',
        content: result.content,
        citations,
        groundedInNotes: citations.length > 0,
        meta: {
          model: result.model,
          evalCount: result.evalCount,
          totalDuration: result.totalDuration,
        },
      },
    });
  } catch (error) {
    console.error('[AI Controller Error]', error.message);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate study guidance. Verify that Ollama is running.',
    });
  }
};

export const getModels = async (req, res) => {
  try {
    const health = await ollamaService.checkHealth();
    return res.json({
      success: true,
      data: health,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
