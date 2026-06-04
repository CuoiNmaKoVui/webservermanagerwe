# Hướng dẫn deploy WebServerManager lên Render

## Phương án khuyến nghị: 1 Web Service duy nhất

Tôi đã cấu hình project theo hướng **backend Express sẽ phục vụ luôn frontend build**.
Đây là cách đơn giản nhất để deploy đồ án này lên Render vì bạn chỉ cần **1 service duy nhất**.

## 1. Chuẩn bị GitHub repository

Khuyến nghị chỉ đưa riêng thư mục `WebServerManager/` lên GitHub để tránh lẫn với các thư mục mẫu khác trong workspace.

## 2. Tạo Web Service trên Render

Tạo một **Web Service** với cấu hình:

- **Root Directory**: `backend`
- **Build Command**: `npm run render-build`
- **Start Command**: `npm start`

> Lưu ý: repository GitHub hiện của bạn đã lấy **thư mục `WebServerManager/` làm root**, nên trên Render chỉ điền `backend`, không điền `WebServerManager/backend`.

## 3. Environment Variables cần thiết

- `NODE_ENV=production`
- `JWT_SECRET=<chuỗi bí mật của bạn>`
- `DB_CONNECTION_STRING=<MongoDB connection string nếu dùng database thật>`

> `PORT` không cần cấu hình thủ công trên Render vì Render sẽ tự cấp qua `process.env.PORT`.

## 4. Cách hoạt động sau deploy

- Backend chạy tại domain Render của service
- Frontend React được build trong bước deploy
- Backend sẽ tự phục vụ file tĩnh trong `../frontend/build`
- API và giao diện dùng **cùng domain**, nên không cần tách riêng frontend/backend

## 5. Kiểm tra sau deploy

### API
- `https://<render-domain>/health`
- `https://<render-domain>/api/status`
- `https://<render-domain>/api/servers`

### Giao diện
- Mở `https://<render-domain>`
- Kiểm tra dashboard có hiển thị trạng thái backend và danh sách server

## 6. Ghi chú quan trọng

- Nếu chưa dùng MongoDB thật, bạn vẫn có thể deploy được vì backend hiện đang dùng dữ liệu mock trong bộ nhớ.
- Khi restart service, dữ liệu mock sẽ mất.
- Nếu sau này muốn tách frontend/backend thành 2 service riêng, bạn vẫn có thể dùng `REACT_APP_API_URL` để trỏ frontend sang backend domain khác.

## 7. Phương án thay thế: tách 2 service

Nếu bạn muốn tách riêng:

- **Backend**: Render Web Service
- **Frontend**: Render Static Site

Khi đó frontend cần biến môi trường:

```env
REACT_APP_API_URL=https://<backend-domain>
```