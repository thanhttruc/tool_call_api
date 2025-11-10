# Tool Call Gemini API

Dự án web Node.js để gọi API Gemini với 2 tham số: đặc tả usecase và template đầu ra.

## Tính năng

- Giao diện web đẹp và hiện đại
- Nhận 2 tham số đầu vào:
  - **Đặc tả Usecase**: Mô tả chi tiết về usecase cần xử lý
  - **Template Đầu Ra**: Template định dạng kết quả mong muốn
- Tự động tạo prompt và gọi Gemini API
- Trả về kết quả theo template đã chỉ định

## Cài đặt

1. Clone hoặc tải dự án về máy

2. Cài đặt dependencies:
```bash
npm install
```

3. Tạo file `.env` từ `.env.example`:
```bash
cp .env.example .env
```

4. Thêm Gemini API Key vào file `.env`:
```
GEMINI_API_KEY=your_api_key_here
```

Lấy API key tại: https://makersuite.google.com/app/apikey

## Chạy ứng dụng

```bash
npm start
```

Hoặc chạy với auto-reload (development):
```bash
npm run dev
```

Server sẽ chạy tại: http://localhost:3000

## Sử dụng

1. Mở trình duyệt và truy cập: http://localhost:3000

2. Điền vào 2 trường:
   - **Đặc tả Usecase**: Mô tả chi tiết về usecase
   - **Template Đầu Ra**: Template định dạng kết quả

3. Click "Tạo Kết Quả với Gemini"

4. Xem kết quả được trả về

## API Endpoint

### POST `/api/generate`

Gọi Gemini API với usecase và template.

**Request Body:**
```json
{
  "usecase": "Tạo email marketing giới thiệu sản phẩm mới",
  "template": "Tiêu đề: [tiêu đề]\nNội dung: [nội dung]\nCTA: [call to action]"
}
```

**Response:**
```json
{
  "success": true,
  "result": "Kết quả từ Gemini...",
  "usecase": "...",
  "template": "..."
}
```

## Cấu trúc dự án

```
tool-call-gemini/
├── server.js          # Express server và API endpoint
├── package.json       # Dependencies
├── .env.example       # Template file cấu hình
├── .gitignore
├── README.md
└── public/
    └── index.html     # Frontend UI
```

## Dependencies

- `express`: Web server framework
- `@google/generative-ai`: Gemini AI SDK
- `cors`: Cross-origin resource sharing
- `dotenv`: Environment variables management

## Lưu ý

- Đảm bảo bạn đã có Gemini API Key hợp lệ
- API key cần được bảo mật, không commit vào git
- File `.env` đã được thêm vào `.gitignore`

