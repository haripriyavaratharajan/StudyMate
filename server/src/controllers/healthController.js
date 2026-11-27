import { getDBStatus } from '../config/db.js';
import { ollamaService } from '../services/ollamaService.js';
import os from 'os';

export const getHealth = async (req, res) => {
  const dbStatus = getDBStatus();
  const ollamaStatus = await ollamaService.checkHealth();

  const totalMem = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
  const freeMem = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);

  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Study Mate API Engine',
    version: '1.0.0',
    system: {
      platform: os.platform(),
      totalMemoryGB: totalMem,
      freeMemoryGB: freeMem,
    },
    database: dbStatus,
    aiEngine: ollamaStatus,
  });
};
