# Hanzi Daily 📇🌸

Ứng dụng flashcard học chữ Hán HSK1 (Hán ngữ 1, 14 bài, 280 chữ):
lật thẻ, vuốt thẻ, đánh dấu đã thuộc, luyện gõ (Typing Practice) với 3 chiều: Hanzi → Pinyin, Pinyin → Hanzi, Tiếng Việt → Hanzi.
Tiến độ học được lưu trong trình duyệt của từng thiết bị.

---

## Phần 1: Đưa code lên GitHub (làm hoàn toàn trên trình duyệt)

1. **Giải nén file ZIP** trên máy tính.
   - Windows: chuột phải vào file `hanzi-daily.zip` → **Extract All** (Giải nén tất cả).
   - Mac: nhấp đúp vào file ZIP.
   Bạn sẽ có một thư mục `hanzi-daily` chứa các file như `index.html`, `package.json`, thư mục `src`.

2. **Tạo tài khoản GitHub** tại https://github.com (nếu chưa có) và đăng nhập.

3. **Tạo kho chứa (repository) mới:**
   - Bấm dấu **+** góc trên bên phải → **New repository**.
   - Repository name: `hanzi-daily`
   - Chọn **Public**.
   - KHÔNG tick ô "Add a README file".
   - Bấm **Create repository**.

4. **Tải code lên:**
   - Trên trang repository mới tạo, bấm liên kết **"uploading an existing file"**.
   - Mở thư mục `hanzi-daily` vừa giải nén, chọn **tất cả** file và thư mục bên trong (`index.html`, `package.json`, `vite.config.js`, `README.md`, `.gitignore`, thư mục `src`), rồi kéo thả vào trang GitHub.
   - Lưu ý: KHÔNG kéo cả thư mục `hanzi-daily` bọc ngoài, và KHÔNG kéo thư mục `node_modules` nếu có.
   - Đợi thanh tải lên xong, kéo xuống dưới, bấm **Commit changes**.
   - Kiểm tra: bạn phải thấy thư mục `src` và file `index.html` ngay ở trang chính của repository.

---

## Phần 2: Đưa lên Internet bằng Vercel (làm trên trình duyệt)

1. Truy cập https://vercel.com và bấm **Sign Up** → chọn **Continue with GitHub**. Cho phép Vercel truy cập GitHub khi được hỏi.

2. Trên trang chủ Vercel, bấm **Add New… → Project**.

3. Tìm repository `hanzi-daily` trong danh sách và bấm **Import**.
   (Nếu không thấy, bấm **Adjust GitHub App Permissions** và cho phép truy cập repository `hanzi-daily`.)

4. Ở màn hình cấu hình, kiểm tra:
   - **Framework Preset:** Vite (Vercel tự nhận ra).
   - **Build Command:** `npm run build` (để mặc định).
   - **Output Directory:** `dist` (để mặc định).
   - Không cần điền biến môi trường (Environment Variables).

5. Bấm **Deploy**. Chờ khoảng 1 đến 2 phút. Khi thấy chữ **Congratulations**, bấm vào ảnh xem trước hoặc liên kết dạng `hanzi-daily-xxxx.vercel.app`.

6. Mở liên kết đó trên **điện thoại** và **máy tính** để học. Bạn có thể thêm vào màn hình chính điện thoại:
   - iPhone (Safari): nút Chia sẻ → **Thêm vào Màn hình chính**.
   - Android (Chrome): menu ⋮ → **Thêm vào màn hình chính**.

---

## Cập nhật sau này

1. Vào repository `hanzi-daily` trên GitHub.
2. Mở file cần sửa → bấm biểu tượng bút chì (Edit), hoặc bấm **Add file → Upload files** để tải file mới đè lên file cũ.
3. Bấm **Commit changes**.
4. Vercel sẽ tự động build và đưa phiên bản mới lên trong vài phút. Không cần làm gì thêm.

---

## Xử lý sự cố

- **Build bị lỗi trên Vercel:** vào tab **Deployments**, bấm vào bản bị lỗi, xem mục **Build Logs**. Chụp màn hình gửi cho người hỗ trợ.
- **Trang trắng khi mở:** mở lại trang bằng trình duyệt, nhấn F12 → tab Console để xem thông báo lỗi.
- **Tiến độ học không giống nhau giữa điện thoại và máy tính:** đúng như thiết kế, vì tiến độ lưu trong trình duyệt của từng thiết bị.
- **Xóa tiến độ:** trong ứng dụng, bấm nút **Đặt lại**.

---

## Chạy trên máy (tùy chọn, dành cho người quen dùng Terminal)

```
npm install
npm run dev      # mở http://localhost:5173
npm run build    # tạo thư mục dist để deploy
```


---

## Cấu hình nhận phản hồi (Formspree)

Nút Feedback gửi phản hồi tới Formspree. Formspree sẽ gửi email cho bạn và lưu lại trong trang quản trị.

1. Vào https://formspree.io và đăng ký (miễn phí), dùng chính email bạn muốn nhận phản hồi.
2. Bấm **New Form**, đặt tên `Hanzi Daily Feedback`.
3. Formspree hiện một đường dẫn dạng `https://formspree.io/f/abcd1234`. Copy đường dẫn này.
4. Trên GitHub, mở file `src/main.js`, bấm biểu tượng bút chì, tìm dòng:
   `const FEEDBACK_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";`
   và thay `YOUR_FORM_ID` bằng mã sau `/f/` (ví dụ `abcd1234`). Bấm **Commit changes**.
5. Vercel sẽ tự deploy lại. Thử gửi một phản hồi thật, sau đó kiểm tra email hoặc mục **Submissions** trong Formspree.

Lưu ý: ứng dụng chỉ hiện thông báo thành công khi Formspree xác nhận đã nhận dữ liệu. Nếu chưa cấu hình hoặc mất mạng, người dùng sẽ thấy thông báo lỗi.
