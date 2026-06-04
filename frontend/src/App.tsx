import React, { useEffect, useState } from 'react';

import './App.css';
import { getApiUrl } from './api';
import ServerList from './components/ServerList';

function App() {
  const [serverStatus, setServerStatus] = useState('Đang kiểm tra...');

  useEffect(() => {
    const checkServerStatus = async () => {
      try {
        const response = await fetch(getApiUrl('/api/status'));

        if (response.ok) {
          const data = await response.json();
          setServerStatus(data.status);
        } else {
          setServerStatus('Backend không hoạt động');
        }
      } catch (error) {
        setServerStatus('Không thể kết nối đến backend');
      }
    };

    checkServerStatus();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Web Server Manager</h1>
        <p>
          Trạng thái backend:{' '}
          <span
            className={`status-indicator ${
              serverStatus.includes('running')
                ? 'success'
                : serverStatus.includes('kiểm tra')
                ? 'warning'
                : 'error'
            }`}
          >
            {serverStatus}
          </span>
        </p>

        <div className="dashboard-container">
          <div className="dashboard-card">
            <h3>Quản lý Server</h3>
            <p>Cấu hình Apache/Nginx</p>
          </div>
          <div className="dashboard-card">
            <h3>Bảng điều khiển</h3>
            <p>Giám sát tình trạng server</p>
          </div>
          <div className="dashboard-card">
            <h3>Cấu hình</h3>
            <p>Cấu hình hệ thống</p>
          </div>
          <div className="dashboard-card">
            <h3>Thông tin hệ thống</h3>
            <p>Xem thông tin chi tiết</p>
          </div>
        </div>
      </header>

      <main className="main-content">
        <ServerList />
      </main>
    </div>
  );
}

export default App;