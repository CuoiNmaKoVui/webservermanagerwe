# Web Server Manager

Dự án quản lý web server với dashboard quản trị

## Mục tiêu

Xây dựng hệ thống quản lý và giám sát web server tích hợp với Apache/Nginx

## Cấu trúc dự án

```
WebServerManager/
├── frontend/      # Giao diện người dùng (React)
├── backend/       # Phần mềm máy chủ (Node.js)
├── config/        # Cấu hình hệ thống
├── database/      # Cấu hình cơ sở dữ liệu
├── scripts/       # Script hỗ trợ triển khai
└── docs/          # Tài liệu dự án
```

## Công nghệ sử dụng

- **Frontend**: React 18, TypeScript, CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (tùy chọn)
- **Quản lý gói**: npm

## Cài đặt

### Yêu cầu hệ thống

- Node.js 14+ 
- npm 6+
- MongoDB (tùy chọn, cho lưu trữ dữ liệu)

### Cài đặt Backend

```bash
cd backend
npm install
```

### Cài đặt Frontend

```bash
cd frontend
npm install
```

## Chạy ứng dụng

### Khởi động Backend

```bash
# Trong thư mục backend
npm start
```

Backend sẽ chạy tại: `http://localhost:5000`

### Khởi động Frontend

```bash
# Trong thư mục frontend
npm start
```

Frontend sẽ chạy tại: `http://localhost:3000`

## API Endpoints

### Tổng quan

- `GET /api/status` - Kiểm tra trạng thái server
- `GET /health` - Health check endpoint
- `GET /api/servers` - Lấy danh sách server
- `GET /api/servers/:id` - Lấy thông tin server theo ID
- `POST /api/servers` - Thêm server mới
- `PUT /api/servers/:id` - Cập nhật thông tin server
- `DELETE /api/servers/:id` - Xóa server
- `POST /api/servers/:id/check-status` - Kiểm tra trạng thái server

### Chi tiết API

#### Lấy danh sách server

```
GET /api/servers
```

Response:
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "Apache Main",
      "type": "apache",
      "status": "running",
      "lastChecked": "2024-01-01T00:00:00.000Z",
      "version": "2.4.57"
    }
  ]
}
```

#### Thêm server mới

```
POST /api/servers
Content-Type: application/json

{
  "name": "New Server",
  "type": "nginx"
}
```

## Cấu hình

### Backend Configuration (.env)

```env
PORT=5000
JWT_SECRET=your_jwt_secret_here
DB_CONNECTION_STRING=mongodb://localhost:27017/webservermanager
NODE_ENV=development
```

### Frontend Configuration

Frontend sử dụng proxy để kết nối với backend. Cấu hình proxy được đặt trong `package.json`:

```json
"proxy": "http://localhost:5000"
```

## Tính năng chính

1. **Dashboard**: Hiển thị tổng quan về các server
2. **Quản lý Server**: Thêm, xóa, sửa, xem thông tin server
3. **Giám sát**: Kiểm tra trạng thái server theo thời gian thực
4. **Cấu hình**: Quản lý cấu hình Apache/Nginx

## Phát triển

### Cấu trúc thư mục chi tiết

```
backend/
├── server.js          # Entry point chính
├── routes/
│   └── serverRoutes.js # API routes cho server management
├── .env               # Cấu hình môi trường
└── package.json

frontend/
├── src/
│   ├── App.tsx        # Component chính
│   ├── App.css        # Styles cho App
│   ├── index.tsx      # Entry point
│   └── index.css      # Global styles
├── public/
└── package.json
```

## Đóng góp

1. Fork repository
2. Tạo branch tính năng mới
3. Commit các thay đổi
4. Push lên branch
5. Tạo Pull Request

## Giấy phép

MIT License

## Liên hệ

Để biết thêm thông tin, vui lòng liên hệ với nhóm phát triển.