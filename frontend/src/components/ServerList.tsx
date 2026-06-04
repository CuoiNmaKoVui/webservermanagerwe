import React, { useEffect, useState } from 'react';

import { getApiUrl } from '../api';
import ServerDetail from './ServerDetail';
import './ServerList.css';

export interface Server {
  id: number;
  name: string;
  type: 'apache' | 'nginx';
  status: 'running' | 'stopped' | 'error' | 'starting' | 'unknown';
  lastChecked: string;
  version?: string;
}

const ServerList: React.FC = () => {
  const [servers, setServers] = useState<Server[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedServerId, setSelectedServerId] = useState<number | null>(null);

  useEffect(() => {
    fetchServers();
  }, []);

  const fetchServers = async () => {
    try {
      const response = await fetch(getApiUrl('/api/servers'));

      if (!response.ok) {
        throw new Error('Failed to fetch servers');
      }

      const data = await response.json();

      if (data.status === 'success') {
        setServers(data.data);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return '#4CAF50';
      case 'stopped':
        return '#FF9800';
      case 'error':
        return '#F44336';
      case 'starting':
        return '#2196F3';
      default:
        return '#9E9E9E';
    }
  };

  const handleServerClick = (serverId: number) => {
    setSelectedServerId(serverId);
  };

  const handleCloseDetail = () => {
    setSelectedServerId(null);
  };

  if (loading) {
    return <div className="server-list-loading">Đang tải...</div>;
  }

  if (error) {
    return <div className="server-list-error">Lỗi: {error}</div>;
  }

  return (
    <div className="server-list">
      <h2>Danh sách Server</h2>

      <div className="server-grid">
        {servers.map((server) => (
          <div
            key={server.id}
            className="server-card"
            onClick={() => handleServerClick(server.id)}
            style={{ cursor: 'pointer' }}
          >
            <div className="server-header">
              <h3>{server.name}</h3>
              <span className="server-type">{server.type.toUpperCase()}</span>
            </div>

            <div className="server-info">
              <div className="server-status">
                <span
                  className="status-dot"
                  style={{ backgroundColor: getStatusColor(server.status) }}
                ></span>
                <span>{server.status}</span>
              </div>

              {server.version && (
                <div className="server-version">Phiên bản: {server.version}</div>
              )}

              <div className="server-last-checked">
                Cập nhật: {new Date(server.lastChecked).toLocaleString('vi-VN')}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedServerId && (
        <ServerDetail
          serverId={selectedServerId}
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
};

export default ServerList;