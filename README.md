# Nguyễn Hồng Loan - Portfolio | Biên Tập Truyền Thông Số

![Nguyễn Hồng Loan Portfolio Banner](/images/portrait.jpg)

## 📌 Giới Thiệu Chung

Đây là dự án **Portfolio Cá Nhân & Hồ Sơ Năng Lực (CV)** của **Nguyễn Hồng Loan** – Sinh viên ngành Truyền thông Đa phương tiện (Học viện Phụ nữ Việt Nam) và là **Cộng tác viên Biên tập viên tại VTV5** từ tháng 7/2026.

* **Persona**: Nguyễn Hồng Loan - Biên tập viên Truyền hình & Sáng tạo nội dung Đa phương tiện.
* **Core Concept**: *"Biên tập truyền thông số"* – Sự giao thoa giữa **Văn hóa truyền thống** (nghiên cứu học thuật, báo chí chuẩn mực) và **Truyền thông số/Đa phương tiện** (tư duy nội dung ngắn viral, thuật toán TikTok/Reels, vlogs cinematic).
* **Tone & Voice**: Chuyên nghiệp, sáng tạo, truyền cảm hứng nhưng giữ vững sự chuẩn mực của ngành Báo chí - Truyền hình.

---

## 🌟 Điểm Nổi Bật & Thành Tích

* 🏆 **Giải Khuyến khích cấp Bộ (2026), Giải Nhất NCKH Sinh viên cấp Học viện (2025)**: Nghiên cứu về mảng văn hoá.
* 🎓 **Học vấn xuất sắc**: GPA **3.42 / 4.0** (Xếp loại Giỏi) - Ngành Truyền thông Đa phương tiện, Học viện Phụ nữ Việt Nam.
* 🌐 **Ngoại ngữ**: Tiếng Anh **IELTS B1**.
* 📺 **VTV5 (từ 07/2026)**: quản lý fanpage "Quét mã nguồn cội", làm E-magazine, tham gia tổ chủ nhiệm và làm nội dung số cho phim sitcom "Mặt trời treo đỉnh núi".
* 🎙️ **Thực tập sinh** tại **Đài Phát thanh & Truyền hình Bắc Giang** (nay là Đài PT&TH Bắc Ninh), tham gia tác nghiệp ảnh hiện trường, phóng sự và phỏng vấn nhân vật.
* 🚀 **Sáng tạo nội dung số**: 
  * Kênh TikTok cá nhân đạt **21K followers**, **1.6M lượt thích**.

---

## 🛠️ Công Nghệ Sử Dụng trong Dự Án

Ứng dụng được xây dựng trên nền tảng Web hiện đại, tối ưu hiệu năng và trải nghiệm người dùng:

* **Frontend Framework**: React 18 + Vite + TypeScript.
* **Styling & UI**: Tailwind CSS (v4) + Lucide Icons.
* **Thiết kế Responsive**: Tối ưu hoàn hảo cho mọi kích thước màn hình (Desktop, Tablet, Mobile).
* **Kiến trúc Dữ liệu Tĩnh**: Tách biệt dữ liệu cấu trúc JSON và mã nguồn hiển thị giúp dễ dàng quản lý và cập nhật nội dung.

---

## 📂 Cấu Trúc Thư Mục Dự Án

```text
nguyen-hong-loan-portfolio/
├── data/                      # Dữ liệu tĩnh cấu hình thông tin cá nhân & dự án
│   ├── page-data.json         # Thông tin cá nhân, học vấn, kỹ năng, kinh nghiệm
│   └── work-data.json         # Danh sách tác phẩm & dự án tiêu biểu
├── public/
│   └── images/                # Hình ảnh dự án, logo, chân dung & biểu tượng
│       ├── home/              # Banner, vector trang chủ, kỹ năng
│       ├── icon/              # Các icon truyền thông & mạng xã hội
│       ├── logo/              # Logo thương hiệu cá nhân
│       └── work/              # Hình ảnh minh họa dự án
├── src/
│   ├── App.tsx                # Giao diện chính của ứng dụng
│   ├── index.css              # Cấu hình Tailwind CSS & tùy chỉnh giao diện
│   └── main.tsx               # Entry point ứng dụng React
├── index.html                 # File HTML gốc
├── metadata.json              # Thông tin ứng dụng AI Studio
├── package.json               # Quản lý dependencies & scripts
├── tsconfig.json              # Cấu hình TypeScript
└── vite.config.ts             # Cấu hình Vite bundler
```

---

## 📋 Hướng Dẫn Cập Nhật Portfolio (Workflow)

Mọi cập nhật thông tin cá nhân hoặc bổ sung tác phẩm mới thực hiện theo quy trình 3 bước:

```mermaid
graph TD
    A[Bước 1: Chuẩn bị Thông tin & Hình ảnh] --> B[Bước 2: Cập nhật nội dung trong src/App.tsx]
    B --> C[Bước 3: Biên dịch & Kiểm tra Responsive]
```

1. **Sửa nội dung trong `src/App.tsx`** (trang lấy nội dung từ các mảng `PROJECTS`, `EXPERIENCES`, `EDUCATION`, `AWARDS` và mục `#vtv5`; file JSON trong `data/` chỉ để tham khảo). File CV PDF tạo từ `cv/CV-Nguyen-Hong-Loan.html`:
   * **Projects**: Bổ sung tên dự án, vai trò, đường dẫn hình ảnh (`/images/work/...`), liên kết xem trực tiếp (Google Drive / TikTok / YouTube / Facebook).
   * **Hình ảnh**: Đặt ảnh mới trong thư mục `/images/work/` tương ứng.
2. **Kiểm tra hiển thị**:
   * Đảm bảo định dạng văn bản dài giữ dấu xuống dòng `\n\n` để đảm bảo phân đoạn đẹp trên giao diện.
   * Linter & Compiler sẽ tự động xác minh tính hợp lệ của mã nguồn.

---

## 🚀 Hướng Dẫn Triển Khai Lên GitHub Pages (Tự Động)

Dự án đã được tích hợp sẵn **GitHub Actions Workflow** tự động build và deploy lên GitHub Pages mỗi khi bạn push code lên GitHub:

### Cách kích hoạt trên GitHub:
1. Vào repository của bạn trên GitHub (ví dụ: `hongloanvwa.github.io` hoặc `Nguyen_Hong_loan`).
2. Nhấn vào tab **Settings** (Cài đặt) ở thanh menu trên cùng của repository.
3. Ở menu bên trái, chọn **Pages**.
4. Tại phần **Build and deployment**:
   - Ở mục **Source**, chọn **GitHub Actions** (thay vì *Deploy from a branch*).
5. Sau khi chọn, GitHub sẽ tự động chạy quy trình build và deploy trang web của bạn lên link `https://hongloanvwa.github.io/`.
6. Chờ khoảng 1–2 phút, tải lại trang là website sẽ hiển thị đầy đủ giao diện, hình ảnh và video!

---

## 💻 Hướng Dẫn Chạy Dự Án Chế Độ Local (Development)

1. **Cài đặt phụ thuộc (Dependencies)**:
   ```bash
   npm install
   ```

2. **Chạy Dev Server**:
   ```bash
   npm run dev
   ```
   Ứng dụng sẽ chạy tại địa chỉ: `http://localhost:3000`

3. **Kiểm tra Build Sản Phẩm**:
   ```bash
   npm run build
   ```

---

## 📞 Thông Tin Liên Hệ & Tương Tác

* 📧 **Email**: hongloanvwa@gmail.com
* 📱 **Điện thoại / Zalo**: +84 369 608 516
* 🎵 **TikTok Cá Nhân**: [@nghongloan](https://www.tiktok.com/@nghongloan)
* 📚 **TikTok Dự Án Văn Học**: [@chuyen.hoc.van](https://www.tiktok.com/@chuyen.hoc.van)
* 👘 **TikTok Dự Án Cổ Phục**: [@moiphoxuaao](https://www.tiktok.com/@moiphoxuaao)
* 🔴 **YouTube**: [@onlyelse_](https://www.youtube.com/@onlyelse_)

---
*© 2026 Nguyễn Hồng Loan. All rights reserved.*
