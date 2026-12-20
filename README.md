# ipa-lessons

Slide bài giảng phát âm tiếng Anh kèm bảng IPA bấm để nghe âm.

- `index.html` — bài 1: phụ âm.
- `vowels-lesson-2.html` — bài 2: nguyên âm; phần Listening dùng `listening-lesson-2-2.mp3`.
- `sesed-lesson-3.html` — bài 3.
- `IPA-Audio/` — file mp3 cho từng âm, dùng chung cho các bài, đặt tên theo `data-id` của thẻ `<audio>` trong trang gốc (vd `2274.mp3`). Bảng ký hiệu → id: `IPA-Audio/symbol-to-audio-id.js`; id ứng với file `SOUND n.mp3` của ô số n trong bảng IPA (không theo số "Button n").
- `IPA-Audio/mouth/<id>.png`, `IPA-Audio/lips/<id>.png|gif` — hình khẩu hình miệng/môi cùng id với âm; bấm vào một âm, hình hiện bên cạnh (`IPA-Audio/mouth-picture-popover.js`).
- `pick-best-english-voice.js` — chọn giọng máy đọc các từ/câu ví dụ không có file mp3: ưu tiên giọng nữ, Anh-Anh, giọng tự nhiên (trên Chrome là "Google UK English Female"). Giọng lấy từ máy của người xem, nên mỗi máy có thể nghe khác nhau.

Trang web:
- Bài 1: https://quoihv-3696.github.io/ipa-lessons/
- Bài 2: https://quoihv-3696.github.io/ipa-lessons/vowels-lesson-2.html
- Bài 3: https://quoihv-3696.github.io/ipa-lessons/sesed-lesson-3.html

Cập nhật bài: sửa file, commit và push lên `main`; GitHub Pages tự cập nhật sau 1–2 phút.
