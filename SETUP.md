# 🚀 HƯỚNG DẪN SETUP DỰ ÁN

## ✅ Bước 1: Kiểm Tra Yêu Cầu

Trước khi bắt đầu, hãy đảm bảo máy bạn có:

### Cài Đặt Node.js

1. Truy cập https://nodejs.org/
2. Download LTS version (18.x trở lên)
3. Chạy installer và follow hướng dẫn
4. Kiểm tra cài đặt:
   ```bash
   node --version
   npm --version
   ```

---

## ✅ Bước 2: Cài Đặt Dependencies

Mở Terminal/PowerShell tại thư mục project:

```bash
cd c:\TUETINGROUP
npm install
```

Chờ khoảng 2-3 phút cho hoàn thành.

---

## ✅ Bước 3: Chạy Development Server

```bash
npm run dev
```

Output sẽ hiển thị:
```
> tuetingroup-website@1.0.0 dev
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

Ready in 2.5s
```

---

## ✅ Bước 4: Mở Website

1. Mở browser (Chrome, Firefox, Edge, Safari)
2. Truy cập: **http://localhost:3000**
3. Website sẽ load với loading animation

---

## 📝 Các Lệnh Hay Dùng

```bash
# Development server (auto-reload)
npm run dev

# Build production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Stop server
# Nhấn Ctrl+C trong terminal
```

---

## 🎨 Tùy Chỉnh Website

### 1. Thay Đổi Màu Sắc

File: `tailwind.config.ts`

```ts
colors: {
  primary: {
    500: '#0ea5e9', // Thay đổi màu xanh dương
  },
  secondary: {
    500: '#22c55e', // Thay đổi màu xanh lá
  },
  accent: {
    500: '#f97316', // Thay đổi màu cam
  },
}
```

### 2. Thay Đổi Nội Dung

- **About Section**: `app/components/AboutSection.tsx`
- **Services**: `app/components/ServicesSection.tsx`
- **Timeline**: `app/components/TimelineSection.tsx`
- **Contact Info**: `app/components/ContactSection.tsx`
- **Footer**: `app/components/Footer.tsx`

### 3. Thay Đổi Font

File: `tailwind.config.ts` > `fontFamily`

```ts
fontFamily: {
  sans: ['Helvetica', 'sans-serif'], // Thay đổi font
}
```

### 4. Thêm Images

1. Đặt ảnh vào thư mục `public/`
2. Import trong component:
```tsx
import Image from 'next/image'

<Image
  src="/images/your-image.jpg"
  alt="Description"
  width={400}
  height={300}
/>
```

---

## 🐛 Troubleshooting

### ❌ Lỗi: "npm command not found"
**Giải pháp**: Node.js chưa được cài đặt hoặc không có trong PATH
- Cài đặt lại Node.js từ nodejs.org
- Restart terminal sau khi cài

### ❌ Port 3000 đã được sử dụng
**Giải pháp**: 
```bash
# Dùng port khác
npm run dev -- -p 3001
```

### ❌ "Module not found" error
**Giải pháp**:
```bash
# Xóa node_modules và cài lại
rm -r node_modules
npm install
```

### ❌ CSS không load đúng
**Giải pháp**:
```bash
# Restart development server
# Nhấn Ctrl+C rồi npm run dev
```

---

## 📦 Build & Deploy

### Build cho Production

```bash
npm run build
```

Kết quả sẽ tạo thư mục `.next` chứa file optimized.

### Deploy lên Vercel (Khuyến Nghị)

1. Push code lên GitHub
2. Đăng ký tài khoản tại https://vercel.com
3. Import project từ GitHub
4. Vercel sẽ tự động build và deploy
5. Website trở nên public!

---

## 📚 Tài Liệu Tham Khảo

- [Next.js Docs](https://nextjs.org/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

---

## 💡 Tips

1. **Hot Reload**: Thay đổi code tự động reload page
2. **Console**: Mở DevTools (F12) để debug
3. **Responsive**: Test trên mobile bằng Device Emulation (F12 > Devices)
4. **Performance**: Dùng Chrome DevTools > Lighthouse để kiểm tra

---

## 🎯 Tất Cả Files Được Tạo

✅ package.json - Dependencies
✅ tsconfig.json - TypeScript config
✅ tailwind.config.ts - Tailwind config
✅ postcss.config.js - CSS processing
✅ next.config.js - Next.js config
✅ app/layout.tsx - Root layout
✅ app/page.tsx - Main page
✅ app/globals.css - Global styles
✅ app/components/*.tsx - 13 React components
✅ README.md - Documentation
✅ SETUP.md - Setup guide (file này)

---

## 🎉 Hoàn Thành!

Website của bạn sẵn sàng. Hãy:
1. Chạy `npm run dev`
2. Truy cập http://localhost:3000
3. Tùy chỉnh theo ý muốn
4. Deploy lên Vercel hoặc hosting khác

**Chúc bạn thành công! 🚀**
