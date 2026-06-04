# Quick Start Guide - WebServerManager

## Tổng quan

WebServerManager là hệ thống quản lý web server với dashboard quản trị, bao gồm:
- **Backend**: Node.js/Express API server (port 5000)
- **Frontend**: React TypeScript dashboard (port 3000)

## Cách chạy ứng dụng

### Phương pháp 1: Chạy riêng lẻ (Recommended)

**Terminal 1 - Backend:**
```bash
# Mở Command Prompt hoặc Terminal
cd backend
npm install  # Chỉ chạy lần đầu
npm start
```

**Terminal 2 - Frontend:**
```bash
# Mở Command Prompt hoặc Terminal mới
cd frontend
npm install  # Chỉ chạy lần đầu
npm start
```

### Phương pháp 2: Sử dụng script (Linux/Mac)

```bash
chmod +x scripts/start-all.sh
./scripts/start-all.sh
```

### Phương pháp 3: Sử dụng script (Windows)

```cmd
scripts\start-all.bat
```

## Kiểm tra ứng dụng

Sau khi khởi động:

1. **Kiểm tra Backend**: Mở trình duyệt và truy cập:
   - `http://localhost:5000/api/status` - Trạng thái server
   - `http://localhost:5000/health` - Health check
   - `http://localhost:5000/api/servers` - Danh sách server (JSON)

2. **Kiểm tra Frontend**: Mở trình duyệt và truy cập:
   - `http://localhost:3000` - Dashboard chính

## Cấu trúc dự án

```
WebServerManager/
├── backend/                    # Node.js/Express API
│   ├── server.js              # Entry point chính
│   ├── routes/
│   │   ├── serverRoutes.js    # API quản lý server
│   │   └── healthRoutes.js    # API health check
│   ├── .env                   # Cấu hình môi trường
│   └── package.json
├── frontend/                   # React TypeScript
│   ├── src/
│   │   ├── App.tsx            # Component chính
│   │   ├── components/
│   │   │   ├── ServerList.tsx # Danh sách server
│   │   │   └── ServerDetail.tsx # Chi tiết server
│   │   └── App.css
│   └── package.json
├── config/                     # Cấu hình hệ thống
├── database/                   # Cấu hình database
├── docs/                       # Tài liệu
├── scripts/                    # Script khởi động
│   ├── start-all.sh           # Linux/Mac
│   └── start-all.bat          # Windows
└── README.md                   # Tài liệu chính
```

## API Endpoints

### Server Management
- `GET /api/servers` - Lấy danh sách server
- `GET /api/servers/:id` - Lấy thông tin server theo ID
- `POST /api/servers` - Thêm server mới
- `PUT /api/servers/:id` - Cập nhật server
- `DELETE /api/servers/:id` - Xóa server
- `POST /api/servers/:id/check-status` - Kiểm tra trạng thái server

### Health Check
- `GET /api/health` - Health check chi tiết
- `GET /api/health/details` - Thông tin hệ thống chi tiết
- `GET /api/health/ping` - Ping nhanh

## Xử lý sự cố

### Lỗi: "Cannot find module"
```bash
# Xóa node_modules và cài đặt lại
rm -rf node_modules package-lock.json
npm install
```

### Lỗi: Port đã được sử dụng
```bash
# Kiểm tra process đang sử dụng port
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Kill process (thay <PID> bằng process ID)
taskkill /PID <PID> /F
```

### Lỗi: CORS
Đảm bảo backend có cấu hình CORS trong `server.js`:
```javascript
app.use(cors());
```

## Tính năng chính

1. **Dashboard**: Hiển thị tổng quan về hệ thống
2. **Danh sách Server**: Hiển thị danh sách các web server (Apache/Nginx)
3. **Chi tiết Server**: Xem thông tin chi tiết và làm mới trạng thái
4. **Health Check**: Giám sát tình trạng hệ thống

## Công nghệ sử dụng

- **Frontend**: React 18, TypeScript, CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (tùy option)

## Hỗ trợ

- Đọc file `README.md` để biết thêm chi tiết
- Đọc file `docs/INSTALLATION.md` để biết hướng dẫn cài đặt chi tiết
- Tạo issue trên repository nếu cần hỗ trợ

## Lưu ý

- Đảm bảo Node.js 14+ và npm 6+ đã được cài đặt
- Backend chạy trên port 5000, frontend chạy trên port 3000
- Frontend sử dụng proxy để kết nối với backend (đã được cấu hình)