# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI thực tế: AI hỗ trợ qua Codex; không có phiên Claude Code.

- Họ tên: Nguyễn Mạnh Thắng
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): Không chạy trong phiên hoàn thiện này
- Chế độ đã dùng: Không áp dụng
- Ngày làm: 2026-12-08

## 1. Nhật ký

Ghi nhận trung thực các kiểm tra đã chạy trong workspace. Quy trình bốn lượt Claude Code không được thực hiện riêng; kết quả test ngay sau Claude Code vì vậy không có.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy lỗi trong nhóm test lần 0 | `node ../starter/kiem_thu/chay.js 0`: # pass 8, # tests 8, # fail 0 | Giữ: triển khai thủ công; 8/8 test lần 0 qua |
| 1 | Chưa đo độc lập ngay sau agent; chức năng rename có trong bản triển khai thủ công | `node ../starter/kiem_thu/chay.js 1`: # pass 12, # tests 12, # fail 0 | Giữ: xác nhận bằng bộ test lần 1 |
| 2 | Chưa đo độc lập ngay sau agent; hạn ngày cần hợp lệ theo lịch và không lệch múi giờ | `node ../starter/kiem_thu/chay.js 2`: # pass 19, # tests 19, # fail 0 | Giữ: xác nhận bằng bộ test lần 2 |
| 3 | Chưa đo độc lập ngay sau agent; kiểm tra xóa không tái sử dụng số việc | `node ../starter/kiem_thu/chay.js 3`: # pass 25, # tests 25, # fail 0 | Giữ: xác nhận bằng bộ test lần 3 |

## 2. Số liệu từng lần

Bản triển khai được viết thủ công, không có lượt gửi agent; các test sau xử lý là số đo thật. Số tệp đổi là số tệp trong commit theo từng chặng.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---:|---:|---:|---:|---:|
| 0 | 1 | Không áp dụng | 8/8 | 0 | 0 |
| 1 | 1 | Không áp dụng | 12/12 (lần 0 đến 1) | 0 | 0 |
| 2 | 1 | Không áp dụng | 19/19 (lần 0 đến 2) | 0 | 0 |
| 3 | 1 | Không áp dụng | 25/25 (lần 0 đến 3) | 0 | 0 |


Ghi chú lịch sử: các chức năng rename, --due và delete được triển khai thủ công cùng bản đầu; các commit Lần 1–3 dưới đây ghi nhận lần xác minh và cập nhật nhật ký, không phải thay đổi mã theo từng câu lệnh của agent.

Kết quả cuối: `node ../starter/kiem_thu/chay.js 3` cho # pass 25, # tests 25, # fail 0. Không có lần quay lui; chưa có số liệu agent để đối chiếu.

