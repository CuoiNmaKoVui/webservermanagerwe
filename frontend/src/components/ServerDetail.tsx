import React, { useEffect, useState } from 'react';

import { getApiUrl } from '../api';
import './ServerDetail.css';

export interface Server {
  id: number;
  name: string;
  type: 'apache' | 'nginx';
  status: 'running' | 'stopped' | 'error' | 'starting' | 'unknown';
  lastChecked: string;
  version?: string;
}

interface ServerDetailProps {
  serverId: number;
  onClose: () => void;
}

const ServerDetail: React.FC<ServerDetailProps> = ({ serverId, onClose }) => {
  const [server, setServer] = useState<Server | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchServerDetail();
  }, [serverId]);

  const fetchServerDetail = async () => {
    try {
      const response = await fetch(getApiUrl(`/api/servers/${serverId}`));

      if (!response.ok) {
        throw new Error('Failed to fetch server details');
      }

      const data = await response.json();

      if (data.status === 'success') {
        setServer(data.data);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);

    try {
      const response = await fetch(getApiUrl(`/api/servers/${serverId}/check-status`), {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to refresh server status');
      }

      const data = await response.json();

      if (data.status === 'success') {
        setServer(data.data);
      }
    } catch (err) {
      console.error('Error refreshing server:', err);
    } finally {
      setRefreshing(false);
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'apache':
        return '🌐';
      case 'nginx':
        return '⚡';
      default:
        return '🖥️';
    }
  };

  if (loading) {
    return (
      <div className="server-detail-overlay">
        <div className="server-detail-modal">
          <div className="modal-content">
            <div className="loading-spinner">Đang tải...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !server) {
    return (
      <div className="server-detail-overlay">
        <div className="server-detail-modal">
          <div className="modal-content">
            <div className="error-message">Lỗi: {error || 'Server not found'}</div>
            <button className="btn-close" onClick={onClose}>
              Đóng
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="server-detail-overlay" onClick={onClose}>
      <div className="server-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="server-type-icon">{getTypeIcon(server.type)}</div>
          <h2>{server.name}</h2>
          <button className="btn-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-row">
            <span className="detail-label">Loại server:</span>
            <span className="detail-value">{server.type.toUpperCase()}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Trạng thái:</span>
            <span className="detail-value">
              <span
                className="status-indicator"
                style={{ backgroundColor: getStatusColor(server.status) }}
              ></span>
              {server.status}
            </span>
          </div>

          {server.version && (
            <div className="detail-row">
              <span className="detail-label">Phiên bản:</span>
              <span className="detail-value">{server.version}</span>
            </div>
          )}

          <div className="detail-row">
            <span className="detail-label">Cập nhật lần cuối:</span>
            <span className="detail-value">
              {new Date(server.lastChecked).toLocaleString('vi-VN')}
            </span>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={handleRefresh} disabled={refreshing}>
            {refreshing ? 'Đang cập nhật...' : 'Làm mới trạng thái'}
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServerDetail;