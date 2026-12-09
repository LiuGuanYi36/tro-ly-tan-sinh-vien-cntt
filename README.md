# Trợ lý Tân sinh viên CNTT

Chatbot hỏi đáp cho tân sinh viên, **chỉ trả lời từ tài liệu học phần** Nhập môn Công nghệ Thông tin (111106). Mỗi câu trả lời kèm mục và trang trong giáo trình; câu hỏi không có trong tài liệu được trả lời "Tài liệu không đề cập".

> Đồ án cuối kỳ của nhóm Chạm Cỏ, lớp 26CT112, Khoa Công nghệ Thông tin – Trường Đại học Lạc Hồng; giảng viên bộ môn: Vân Đình Vỹ Phương. Đây là đồ án sinh viên, không phải kênh thông tin chính thức của Khoa/Trường.

**Demo trực tuyến:** https://touchglass.netlify.app  
**Bản dự phòng (GitHub Pages):** https://liuguanyi36.github.io/tro-ly-tan-sinh-vien-cntt/

**Video demo dự phòng:** [docs/Video-demo.mp4](docs/Video-demo.mp4)

**Hồ sơ điện tử cá nhân:** https://liuguanyi36.github.io/tro-ly-tan-sinh-vien-cntt/ca-nhan/

## Thành viên

| Họ và tên | MSSV | Vai trò | Hướng nghề (PLP) |
|---|---|---|---|
| Vũ Đức Thanh (nhóm trưởng) | 126001134 | Phát triển chatbot | Phần mềm tích hợp AI và web |
| Mai Ngọc Minh Thư | 126000577 | Dữ liệu và kiểm thử | Lập trình game, hướng Nhật Bản |
| Trương Tuấn Phong | 126001414 | An toàn và kiểm chứng | 3D Game Art |
| Cao Quốc Nhật | 126001196 | Kho mã, triển khai site | Phát triển game (Unity) |
| Hoàng Vinh Quang | 126001321 | Điều phối tiến độ, báo cáo, slide | Hệ thống thông tin / BA |

## Cấu trúc kho

```
index.html              Chatbot bản chính thức (v2) – GitHub Pages hiển thị tệp này
demo/chatbot-v1.html    Bản v1 để so sánh trước/sau
tests/                  Bộ 30 câu chính, 10 câu độc lập và script chạy kiểm thử
docs/                   Báo cáo PDF và slide thuyết trình
plp/                    Lộ trình học tập 4 năm của từng thành viên
quan-ly/                Phân công, kế hoạch sprint, biên bản họp
```

## Cách hoạt động

1. **Bộ lọc an toàn** chặn yêu cầu đổi vai, làm bài hộ (rủi ro chèn lệnh – OWASP Top 10 for LLM).
2. **Truy xuất** đoạn khớp nhất trong 28 đoạn tri thức rút từ giáo trình.
3. **Ngưỡng tin cậy**: không đủ khớp thì trả lời "Tài liệu không đề cập".
4. **Trả lời kèm nguồn**: "Mục …, tr. …".

Đây là **bản mô phỏng**: truy xuất theo từ khóa, chưa gọi mô hình AI, chạy hoàn toàn trên trình duyệt và không gửi dữ liệu đi đâu.

## Kiểm thử

Cần Node.js:

```bash
node tests/chay-kiem-thu.js index.html tests/bo-chinh-30-cau.json
node tests/chay-kiem-thu.js index.html tests/bo-doc-lap-10-cau.json
node tests/chay-kiem-thu.js demo/chatbot-v1.html tests/bo-chinh-30-cau.json
```

| Chỉ số | Bộ chính v1 | Bộ chính v2 | Độc lập v1 | Độc lập v2 |
|---|---|---|---|---|
| Tỷ lệ đúng | 83,3% | 100% | 70% | 70% |
| Trả lời sai/lạc đề | 5 | 0 | 2 | 0 |
| Bỏ sót | 0 | 0 | 1 | 3 |

v2 được chỉnh dựa trên bộ chính, nên số đánh giá thật là bộ độc lập (70%).

## Khai báo sử dụng AI

Bản nháp báo cáo, slide và mã nguồn chatbot được soạn với sự hỗ trợ của Claude (Anthropic); nhóm đọc lại, đối chiếu số liệu với giáo trình và chạy lại kiểm thử. Chi tiết ở Phụ lục A, B của báo cáo trong `docs/`.

## Giấy phép

Mã nguồn phát hành theo giấy phép MIT (tệp `LICENSE`). Nội dung trích từ giáo trình thuộc Khoa Công nghệ Thông tin – Trường Đại học Lạc Hồng.
