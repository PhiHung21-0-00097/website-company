# Next.js + TypeScript + Tailwind CSS Starter

Bộ khung dự án dùng **Next.js App Router**, **TypeScript strict** và **Tailwind CSS**. Đã cấu hình metadata SEO, robots.txt, sitemap.xml, Open Graph cơ bản và cấu trúc thư mục dễ mở rộng.

## Yêu cầu

- Node.js phiên bản LTS hiện hành
- npm

## Chạy dự án

```bash
npm install
npm run dev
```

Mở http://localhost:3000

## Các lệnh

```bash
npm run dev       # Chạy môi trường phát triển
npm run build     # Build production
npm run start     # Chạy bản production sau khi build
npm run lint      # Kiểm tra ESLint
npm run typecheck # Kiểm tra TypeScript
```

## Cấu trúc thư mục

```text
src/
├── app/
│   ├── (website)/       # Nhóm route giao diện website
│   ├── globals.css      # Tailwind và CSS toàn cục
│   ├── layout.tsx       # Root layout + metadata mặc định
│   ├── page.tsx         # Trang chủ
│   ├── robots.ts        # Tự sinh /robots.txt
│   └── sitemap.ts       # Tự sinh /sitemap.xml
├── components/
│   ├── layout/          # Header, Footer...
│   └── ui/              # Component dùng lại
├── lib/                 # Hàm tiện ích, cấu hình dùng chung
└── types/               # TypeScript types dùng chung
public/
└── images/
```

## Thiết lập SEO

1. Mở `.env.example`, đổi `NEXT_PUBLIC_SITE_URL` thành domain thật.
2. Metadata mặc định nằm trong `src/app/layout.tsx`.
3. Cập nhật `title`, `description`, Open Graph image và metadata theo nội dung website.
4. Các trang mới nên khai báo `metadata` riêng hoặc `generateMetadata`.
5. `robots.ts` và `sitemap.ts` được Next.js tự động phục vụ tại `/robots.txt` và `/sitemap.xml`.

Lưu ý: SEO kỹ thuật đã được dựng sẵn ở mức nền tảng. Thứ hạng tìm kiếm còn phụ thuộc nội dung, tốc độ, liên kết, dữ liệu có cấu trúc và việc xác minh website trên Google Search Console.
