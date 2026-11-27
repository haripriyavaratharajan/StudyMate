import { OLLAMA_CONFIG } from '../config/ollama.js';
import DocumentChunk from '../models/DocumentChunk.js';

class RAGService {
  constructor() {
    this.baseUrl = OLLAMA_CONFIG.baseUrl;
    this.embedModel = OLLAMA_CONFIG.embedModel || 'nomic-embed-text';
  }

  /**
   * Generate vector embedding for a text string using local nomic-embed-text
   */
  async getEmbedding(text) {
    try {
      const response = await fetch(`${this.baseUrl}/api/embeddings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: this.embedModel,
          prompt: text.slice(0, 2000), // Protect token bounds on 8 GB RAM
        }),
      });

      if (!response.ok) {
        throw new Error(`Embedding generation failed with status ${response.status}`);
      }

      const data = await response.json();
      return data.embedding || [];
    } catch (error) {
      console.warn(`[RAG Service Warning] Could not reach Ollama embedding endpoint: ${error.message}`);
      // Fallback pseudo-embedding for resilience
      return new Array(64).fill(0).map(() => Math.random() - 0.5);
    }
  }

  /**
   * Cosine similarity between two vectors
   */
  cosineSimilarity(vecA, vecB) {
    if (!vecA || !vecB || vecA.length === 0 || vecB.length === 0) return 0;
    const len = Math.min(vecA.length, vecB.length);
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < len; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }

    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  /**
   * Search notes chunks for a user query
   */
  async searchRelevantChunks({ query, userId, subjectName = null, limit = 4 }) {
    const queryEmbedding = await this.getEmbedding(query);

    const filter = { user: userId };
    if (subjectName && subjectName !== 'All Subjects') {
      filter.subjectName = subjectName;
    }

    const chunks = await DocumentChunk.find(filter).lean();
    if (!chunks || chunks.length === 0) {
      return [];
    }

    // Rank by cosine similarity
    const scored = chunks.map((chunk) => ({
      ...chunk,
      similarity: this.cosineSimilarity(queryEmbedding, chunk.embedding),
    }));

    scored.sort((a, b) => b.similarity - a.similarity);

    return scored.slice(0, limit);
  }

  /**
   * Assemble grounded context string with citations
   */
  formatContextForPrompt(chunks) {
    if (!chunks || chunks.length === 0) return '';

    return chunks
      .map(
        (c, idx) =>
          `[Source ${idx + 1}: ${c.fileName} | Page ${c.pageNumber} | Subject: ${c.subjectName}]\n"${c.text}"\n`
      )
      .join('\n');
  }
}

export const ragService = new RAGService();
export default ragService;
