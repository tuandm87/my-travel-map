# 🗺️ Nhật Ký Hành Trình (My Travel Map)

Ứng dụng bản đồ tương tác hiển thị danh sách **13 địa điểm du lịch** được tổng hợp tự động từ thư viện **Google Photos**, xây dựng bằng **React + Vite + Tailwind CSS + Leaflet** và cấu hình sẵn sàng để đẩy lên **GitHub** và triển khai trên **Vercel** (không cần API key bản đồ).

## ✨ Tính năng nổi bật
- **Bản đồ tương tác trực quan**: Hiển thị ghim đánh dấu phân màu theo từng vùng miền (Miền Bắc, Miền Trung & Tây Nguyên, Miền Nam, Quốc tế).
- **Lọc & Tìm kiếm nhanh**: Lọc theo khu vực hoặc tìm theo tên địa điểm, loại hình trải nghiệm.
- **Tuyến hành trình**: Bật/tắt đường nối các điểm đến trên bản đồ.
- **Sẵn sàng cho Vercel**: Cấu hình sẵn `vercel.json` và Vite build tối ưu.

## 🚀 Hướng dẫn đẩy lên GitHub & Deploy lên Vercel

### 1. Chạy thử trên máy cá nhân (tùy chọn)
```bash
npm install
npm run dev
```

### 2. Đẩy project lên GitHub
Mở Terminal trong thư mục dự án và chạy:
```bash
git init
git add .
git commit -m "feat: initialize travel map from Google Photos"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO_NAME>.git
git push -u origin main
```

### 3. Deploy lên Vercel
1. Truy cập [vercel.com](https://vercel.com) và đăng nhập bằng tài khoản GitHub.
2. Nhấn **Add New... → Project**.
3. Chọn repository vừa tạo và nhấn **Deploy** (Vercel tự động nhận diện framework **Vite**).

## 📝 Thêm địa điểm mới trong tương lai
Mở file `src/data/destinations.js` và thêm một object mới vào mảng `DESTINATIONS` với tọa độ `lat`, `lng` tương ứng.
