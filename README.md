# Sinh nhật Phương ♡

Website quà sinh nhật nhỏ, chạy hoàn toàn trên frontend, phù hợp để deploy bằng **GitHub Pages**.

## Cách dùng nhanh

1. Đặt ảnh của hai bạn vào:

```text
public/images/us.jpg
```

2. Đặt nhạc vào:

```text
public/music/birthday.mp3
```

3. Mở `index.html` bằng một local server, hoặc đẩy lên GitHub Pages rồi gửi link cho Phương.

Ngày sinh mặc định để mở khóa là **26/08/2004**.

## Xem trước trên máy

Không nên mở file bằng `file://` vì trình duyệt có thể chặn nhạc.

Dùng một trong các lệnh sau, chạy trong thư mục project:

```bash
npx --yes serve -p 4173
```

hoặc:

```bash
python -m http.server 4173
```

Rồi mở: [http://localhost:4173](http://localhost:4173)

## Deploy GitHub Pages

1. Tạo repository mới, ví dụ `birthday-phuong`.
2. Đẩy toàn bộ file trong thư mục này lên nhánh `main`.
3. Vào **Settings → Pages**.
4. Source chọn **Deploy from a branch**.
5. Branch chọn `main`, folder chọn `/ (root)`.
6. Đợi vài phút, link sẽ có dạng:

```text
https://username.github.io/birthday-phuong/
```

File `.nojekyll` đã được thêm sẵn để GitHub Pages không xử lý site bằng Jekyll.

## Thay nội dung

Mở `script.js` và sửa `CONFIG` nếu cần:

```javascript
const CONFIG = {
  birthDate: {
    day: 26,
    month: 8,
    year: 2004,
  },
  name: "Phương",
  cakeMessage: "Chúc mừng sinh nhật<br>em Phương iuuu ♡",
  songTitle: "Một bài hát dành cho em ♡",
  imagePath: "public/images/us.jpg",
  musicPath: "public/music/birthday.mp3",
};
```

Ảnh nền sẽ tự `cover` theo màn hình. Website vẫn chạy nếu chưa có ảnh hoặc nhạc; chỉ cần thêm file đúng tên là dùng được ngay.

## Ghi chú nhỏ

- Nến mặc định đang cháy. Có thể tắt / bật lại.
- Nhạc sẽ thử tự phát sau khi nhập đúng ngày sinh. Nếu trình duyệt chặn autoplay, Phương bấm **Bật nhạc ♫**.
- Ảnh nền được làm mờ / phủ lớp hồng-kem để bánh và chữ vẫn đọc rõ.
