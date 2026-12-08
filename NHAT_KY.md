# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI thực tế: Codex đã hỗ trợ phân tích diff và sửa mã theo yêu cầu của người học. Đề gốc ghi phần này là AI-0; nhật ký nêu rõ cách làm thực tế.

- Họ tên: Chưa cung cấp
- Lớp: Chưa cung cấp
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 28`, `# fail 0`

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (USAGE) | Giữ | Hướng dẫn đã nêu cả `delete` và `clear`, khớp hai lệnh được yêu cầu. | `node todo.js abc`: in hướng dẫn chứa `delete <số> | clear`. |
| `todo.js` dòng 12–13 (định tuyến lệnh) | Giữ | Hai lệnh mới được nối vào bộ định tuyến hiện có; không thay đổi các lệnh cũ. | `git show HEAD -- todo.js`: thêm `delete` gọi `removeTask`, `clear` gọi `clearDone`. |
| `src/store.js` dòng 4–5 (DATA_FILE) | Sửa | Đường dẫn tương đối theo thư mục terminal; khi chạy app từ thư mục khác, `list` đọc nhầm dữ liệu. | `node ../chay_test.js` trước sửa: `not ok 8`; sau sửa: `ok 8`. Đổi sang đường dẫn từ `__dirname`. |
| `src/tasks.js` dòng 55–60 (`removeTask`) | Sửa | Không kiểm tra mã việc; `splice(-1, 1)` xóa việc cuối khi thiếu hoặc nhập mã không tồn tại. | `node ../chay_test.js` trước sửa: `not ok 21`, `not ok 22`, `not ok 23`; sau sửa cả ba `ok`. Thêm kiểm tra `parseId` và báo `UserError` nếu không tìm thấy việc. |
| `src/tasks.js` dòng 63–68 (`clearDone`) | Sửa | Gọi `fs.writeJsonSync`, hàm không tồn tại trong `node:fs`; ngoài ra điều kiện `!t.done` coi mọi giá trị truthy là đã xong. | `node -e "console.log(typeof require('node:fs').readFileSync)"`: `function`; test trước sửa 26–28 lỗi `TypeError: fs.writeJsonSync is not a function`; sau sửa `node ../chay_test.js`: `# pass 28`. Chuyển sang `store.save` và chỉ xóa khi `done === true`. |
| `src/tasks.js` dòng 68 (thông báo số lượng clear) | Giữ | Thông báo tiếp tục trả số việc đã xóa theo yêu cầu commit. | Lệnh kiểm thủ công `node todo.js clear` in `Đã xóa 1 việc đã xong`; danh sách sau đó còn việc chưa xong. |


