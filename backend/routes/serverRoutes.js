const express = require('express');

const router = express.Router();

const servers = [
  {
    id: 1,
    name: 'Apache Main',
    type: 'apache',
    status: 'running',
    lastChecked: new Date().toISOString(),
    version: '2.4.57',
  },
  {
    id: 2,
    name: 'Nginx Secondary',
    type: 'nginx',
    status: 'running',
    lastChecked: new Date().toISOString(),
    version: '1.25.3',
  },
];

router.get('/', (req, res) => {
  try {
    res.json({ status: 'success', data: servers });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch servers' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const serverId = parseInt(req.params.id, 10);
    const server = servers.find((item) => item.id === serverId);

    if (!server) {
      return res.status(404).json({ status: 'error', message: 'Server not found' });
    }

    return res.json({ status: 'success', data: server });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to fetch server' });
  }
});

router.post('/', (req, res) => {
  try {
    const newServer = {
      id: servers.length + 1,
      name: req.body.name || `Server ${servers.length + 1}`,
      type: req.body.type || 'apache',
      status: 'unknown',
      lastChecked: new Date().toISOString(),
    };

    servers.push(newServer);

    return res.status(201).json({ status: 'success', data: newServer });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to create server' });
  }
});

router.put('/:id', (req, res) => {
  try {
    const serverId = parseInt(req.params.id, 10);
    const serverIndex = servers.findIndex((item) => item.id === serverId);

    if (serverIndex === -1) {
      return res.status(404).json({ status: 'error', message: 'Server not found' });
    }

    const updatedServer = {
      ...servers[serverIndex],
      ...req.body,
      lastChecked: new Date().toISOString(),
    };

    servers[serverIndex] = updatedServer;

    return res.json({ status: 'success', data: updatedServer });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to update server' });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const serverId = parseInt(req.params.id, 10);
    const serverIndex = servers.findIndex((item) => item.id === serverId);

    if (serverIndex === -1) {
      return res.status(404).json({ status: 'error', message: 'Server not found' });
    }

    const deletedServer = servers.splice(serverIndex, 1)[0];

    return res.json({ status: 'success', data: deletedServer });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to delete server' });
  }
});

router.post('/:id/check-status', (req, res) => {
  try {
    const serverId = parseInt(req.params.id, 10);
    const serverIndex = servers.findIndex((item) => item.id === serverId);

    if (serverIndex === -1) {
      return res.status(404).json({ status: 'error', message: 'Server not found' });
    }

    const statuses = ['running', 'stopped', 'error', 'starting'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    const updatedServer = {
      ...servers[serverIndex],
      status: randomStatus,
      lastChecked: new Date().toISOString(),
    };

    servers[serverIndex] = updatedServer;

    return res.json({ status: 'success', data: updatedServer });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to check server status' });
  }
});

module.exports = router;