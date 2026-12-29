# Website An D.nima Candle

- Chạy thử: `npm install`, rồi `npm run dev`, mở http://localhost:3000
- Sửa giá gốc, phần trăm giảm giá (`giam`), mùi hương, liên hệ: `lib/data.ts`
- Sửa bài viết trong mục Tìm hiểu: `lib/bai-viet.ts`. Thêm bài (hoặc sản phẩm) mới thì tạo thêm một thư mục trong `app/tim-hieu` (hoặc `app/san-pham`), chép theo thư mục có sẵn
- Bật chatbot AI trên web thật: thêm secret `ANTHROPIC_API_KEY` trong phần cài đặt của Worker trên Cloudflare. Chạy thử trên máy: chép `.env.example` thành `.dev.vars` và điền khóa. Không có khóa thì chatbot dùng câu trả lời trong `lib/tra-loi-san.ts`.
- Chạy thử giống máy chủ thật, có cả chatbot: `npm run build`, rồi `npm start`
- Đưa lên Cloudflare: lệnh build `npm run build`, lệnh deploy `npx wrangler deploy` (cấu hình ở `wrangler.jsonc`)
- Bản xem thử tĩnh: `npm run preview:build`, kết quả ở `preview/out`

Đơn hàng hiện được soạn sẵn để khách gửi qua Zalo. Website không nhận hay lưu đơn.

Phông chữ Noto Serif Display và Be Vietnam Pro dùng giấy phép SIL OFL 1.1.
