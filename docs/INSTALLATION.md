# Hướng dẫn cài đặt WebServerManager

## Yêu cầu hệ thống

- **Node.js**: Phiên bản 14 trở lên
- **npm**: Phiên bản 6 trở lên
- **MongoDB** (tùy chọn): Cho lưu trữ dữ liệu lâu dài

## Các bước cài đặt

### 1. Clone hoặc tải dự án

```bash
# Nếu sử dụng git
git clone <repository-url>
cd WebServerManager
```

### 2. Cài đặt Backend

```bash
# Di chuyển vào thư mục backend
cd backend

# Cài đặt dependencies
npm install

# Sao chép file .env.example thành .env (nếu có)
cp .env.example .env

# Chỉnh sửa file .env với cấu hình của bạn
# PORT=5000
# JWT_SECRET=your_jwt_secret_here
# DB_CONNECTION_STRING=mongodb://localhost:27017/webservermanager
# NODE_ENV=development
```

### 3. Cài đặt Frontend

```bash
# Quay lại thư mục gốc và di chuyển vào frontend
cd ../frontend

# Cài đặt dependencies
npm install
```

### 4. Cài đặt MongoDB (tùy chọn)

Nếu bạn muốn sử dụng MongoDB để lưu trữ dữ liệu:

```bash
# Trên Ubuntu/Debian
sudo apt-get install mongodb

# Trên macOS với Homebrew
brew install mongodb

# Trên Windows, tải từ trang chủ MongoDB
# https://www.mongodb.com/try/download/community
```

## Chạy ứng dụng

### Phương pháp 1: Sử dụng script tự động

**Trên Linux/macOS:**
```bash
chmod +x scripts/start-all.sh
./scripts/start-all.sh
```

**Trên Windows:**
```cmd
scripts\start-all.bat
```

### Phương pháp 2: Chạy thủ công

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

Backend sẽ chạy tại: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Frontend will chạy tại: `http://localhost:3000`

## Kiểm tra cài đặt

### Kiểm tra Backend

Mở trình duyệt và truy cập:
- `http://localhost:5000/health` - Health check endpoint
- `http://localhost:5000/api/status` - API status

### Kiểm tra Frontend

Mở trình duyệt và truy cập:
- `http://localhost:3000` - Trang chủ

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
# Trên Linux/macOS:
lsof -i :5000
lsof -i :3000

# Trên Windows:
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Kill process (thay <PID> bằng process ID thực tế)
kill <PID>
```

### Lỗi: CORS

Đảm bảo backend có cấu hình CORS đúng trong `server.js`:
```javascript
app.use(cors());
```

## Cập nhật

```bash
# Kéo code mới nhất
git pull origin main

# Cài đặt lại dependencies
cd backend && npm install
cd ../frontend && npm install
```

## Gỡ cài đặt

Để gỡ cài đặt hoàn toàn:

```bash
# Xóa các thư mục node_modules
rm -rf backend/node_modules frontend/node_modules

# Xóa các file build
rm -rf backend/dist frontend/build

# Xóa cơ sở dữ liệu (nếu có)
mongo
use webservermanager
db.dropDatabase()
```

## Hỗ trợ

Nếu bạn gặp vấn đề, vui lòng:
1. Kiểm tra file README.md chính
2. Kiểm tra logs trong terminal
3. Tạo issue trên repository nếu cần hỗ trợ thêm