const express = require('express');
const os = require('os');

const router = express.Router();

const getSystemHealth = () => {
  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    platform: process.platform,
    nodeVersion: process.version,
    cpu: {
      arch: process.arch,
      cores: os.cpus().length,
    },
    services: {
      backend: {
        status: 'running',
        port: process.env.PORT || 5000,
      },
      database: {
        status: process.env.DB_CONNECTION_STRING ? 'configured' : 'not configured',
      },
    },
  };
};

router.get('/', (req, res) => {
  try {
    const health = getSystemHealth();
    return res.json({ status: 'success', data: health });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Failed to get system health',
      details: error.message,
    });
  }
});

router.get('/details', (req, res) => {
  try {
    const details = {
      system: {
        hostname: os.hostname(),
        type: os.type(),
        release: os.release(),
        platform: os.platform(),
        arch: os.arch(),
        totalMemory: os.totalmem(),
        freeMemory: os.freemem(),
        cpus: os.cpus().length,
        networkInterfaces: os.networkInterfaces(),
      },
      process: {
        pid: process.pid,
        uptime: process.uptime(),
        memoryUsage: process.memoryUsage(),
        cpuUsage: process.cpuUsage(),
        versions: process.versions,
      },
      environment: {
        NODE_ENV: process.env.NODE_ENV,
        PORT: process.env.PORT,
      },
    };

    return res.json({ status: 'success', data: details });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Failed to get system details',
      details: error.message,
    });
  }
});

router.get('/ping', (req, res) => {
  return res.json({ status: 'pong', timestamp: new Date().toISOString() });
});

module.exports = router;