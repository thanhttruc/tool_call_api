import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Khởi tạo Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// API endpoint để gọi Gemini
app.post('/api/generate', async (req, res) => {
  try {
    const { usecase, template } = req.body;

    // Validate input
    if (!usecase || !template) {
      return res.status(400).json({
        error: 'Thiếu tham số. Vui lòng cung cấp cả usecase và template.'
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY chưa được cấu hình. Vui lòng tạo file .env và thêm GEMINI_API_KEY.'
      });
    }

    // Tạo prompt từ usecase và template
    const prompt = `
Dựa trên đặc tả usecase và template đầu ra sau đây, hãy tạo kết quả phù hợp:

**Đặc tả Usecase:**
${usecase}

**Template Đầu Ra:**
${template}

Hãy tạo kết quả theo đúng template và đáp ứng các yêu cầu trong usecase.
`;

    // Gọi Gemini API
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Trả về kết quả
    res.json({
      success: true,
      result: text,
      usecase: usecase,
      template: template
    });

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    res.status(500).json({
      error: 'Lỗi khi gọi Gemini API',
      message: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/generate`);
});

