# ⚡ QUICK START GUIDE

## 🎯 Bắt đầu trong 5 phút!

### Bước 1: Cài Node.js (nếu chưa có)
- Tải từ: https://nodejs.org/ (LTS version)
- Chọn tải & cài đặt
- Restart máy

### Bước 2: Mở Terminal ở thư mục project
```bash
cd c:\TUETINGROUP
```

### Bước 3: Cài dependencies
```bash
npm install
```
⏳ Chờ khoảng 2-3 phút

### Bước 4: Chạy development server
```bash
npm run dev
```

### Bước 5: Mở browser
Truy cập: **http://localhost:3000**

---

## 🎨 Tùy Chỉnh Nhanh

### Đổi Nội Dung
1. Mở file: `app/components/AboutSection.tsx`
2. Tìm dòng cần sửa
3. Thay đổi text
4. Browser tự động reload

### Đổi Màu
1. Mở file: `tailwind.config.ts`
2. Tìm section `colors`
3. Đổi giá trị hex colors
4. Save & website cập nhật

### Đổi Logo/Images
1. Đặt ảnh vào thư mục `public/`
2. Import trong component
3. Thay thế hình cũ

---

## 📞 Thông Tin Công Ty

Tất cả thông tin được lưu trong các files:
- **Contact**: `app/components/ContactSection.tsx`
- **About**: `app/components/AboutSection.tsx`
- **Services**: `app/components/ServicesSection.tsx`
- **Footer**: `app/components/Footer.tsx`

---

## 🚀 Deploy (Production)

### Build
```bash
npm run build
npm start
```

### Deploy lên Vercel (1 phút)
1. Push code lên GitHub
2. Đăng nhập: https://vercel.com
3. Import từ GitHub
4. Deploy auto
5. Website live! 🎉

---

## ⚠️ Nếu Có Lỗi

### "npm command not found"
→ Cài lại Node.js, restart terminal

### Port 3000 bận
```bash
npm run dev -- -p 3001
```

### CSS không load
```bash
Ctrl+C (stop server)
npm run dev (chạy lại)
```

---

## 📚 Files Quan Trọng

```
app/
├── components/
│   ├── HeroSection.tsx       ← Hero intro
│   ├── AboutSection.tsx      ← About công ty
│   ├── ServicesSection.tsx   ← Dịch vụ
│   ├── StatsSection.tsx      ← Thống kê
│   ├── ContactSection.tsx    ← Form liên hệ
│   └── ... (8 files khác)
├── page.tsx                  ← Main page
└── globals.css               ← Global styles

tailwind.config.ts            ← Colors & design
package.json                  ← Dependencies
```

---

## ✅ Danh Sách Check

- [x] HTML structure: OK
- [x] Styling: TailwindCSS OK
- [x] Animations: Framer Motion OK
- [x] Icons: Lucide React OK
- [x] Responsive: Mobile OK
- [x] SEO: Metadata OK
- [x] Dark mode: OK
- [x] All 8 sections: OK

---

## 🎉 Hoàn Thành!

Website của bạn sẵn sàng. Hãy:
1. Chạy `npm run dev`
2. Xem kết quả tại http://localhost:3000
3. Tùy chỉnh theo ý muốn
4. Deploy khi sẵn sàng

**Mọi câu hỏi, xem file SETUP.md hoặc README.md**
