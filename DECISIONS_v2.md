# Marchwater v2 — dân số, thời gian và nghề

Người chơi yêu cầu dân số tự nhiên có thể nhân đôi qua mỗi thế hệ 20 năm. Dân và quân ở ngoài thành ngừng đóng góp. Một phút thực bằng một năm trong game. Hiệu suất nghề tăng 0,1 sau mỗi 30 giây thực hành. Con số 4.122 và 4.087 của v1 là tổng số **người được đề nghị nhập cư** qua 1.500 năm thí nghiệm. Luật sinh tại thành trước đây chỉ cho một trẻ mỗi năm.

## Luật trong bản v2

- Dân sáng lập được chia đều tiến độ gia đình trong chu kỳ 20 năm. Sinh con xét cuối mỗi năm. Một người mới sinh bắt đầu chu kỳ từ đầu. Trẻ từ 16 tuổi có thể làm việc. Mỗi ca sinh cần hai người trưởng thành từ 18 tuổi đang ở trong thành. Cha mẹ và tố chất thừa hưởng được giữ trong sổ dân.
- Quy ước bên trong thành là phạm vi 5 bước ô ngang hoặc dọc quanh điểm lập làng. Dân làm việc ngoài phạm vi này tạm dừng tích lũy. Quân, thuyền và đoàn vận tải dùng vị trí hiện tại của cả đoàn. Lính đóng trong thành vẫn tính. Người hồi hương tiếp tục từ tiến độ trước khi đi. Đoàn do thám mất quyền điều khiển không được tính khi đang đi.
- Thiếu lương, thiếu nước hoặc chưa hồi phục từ thiếu khẩu phần sẽ hoãn sinh. Mỗi người chỉ có thể giữ một lượt đang chờ. Dân có thể mất do đói hoặc giao chiến. Bản cân bằng này chưa mô phỏng tử vong do tuổi già.
- Một mùa 15 giây. Giữ ván mặc định 80 phút, chủ phòng có thêm lựa chọn 160, 180 và 200 phút. Quy tắc tiếp nhận đoàn nhỏ, độ hiếm và cơ hội theo địa lý tiếp tục áp dụng cho nhập cư. Cổng xét một lần mỗi phút thực.
- Hiệu suất nghề tăng theo nấc 0,1, tối đa 1,0. Dân mới từ 0,8 lên 1,0 sau 60 giây thực hành. Người đổi nghề từ 0,5 lên 1,0 sau 150 giây. Khi dừng làm việc, thời gian thực hành đã tích lũy được giữ lại.
- Máy chủ gửi tổng dân, số trẻ, người trưởng thành trong thành, người ngoài thành, thống kê nghề và tối đa 48 bản ghi cá nhân trên mỗi trang. Điều này cho phép mở sổ dân vài nghìn người trong giao diện multiplayer.

## Kết quả chạy mô phỏng

Hai phe bắt đầu bằng 24 dân, hạt giống và kho lương nước bằng 0. Bộ thử tăng số dân đi lấy nước và hái lượm theo quy mô dân số, không tiếp nhận người ngoài. Máy chủ chạy qua toàn bộ 10.800 bước của ván 180 phút. Tại các năm 20, 40, 60, 80, 100, 120, 140, 160 và 180, phe được kiểm tra có lần lượt **48, 96, 192, 384, 768, 1.536, 3.072, 6.144 và 12.288 người**. Đây là mô hình có đủ người tại thành và đủ tiếp tế.

Các kiểm tra khác bao gồm dân đi làm xa, lính đồn trú, đoàn ra ngoài và trở về, người đi do thám, hoãn sinh khi thiếu khẩu phần, chỉ còn một người trưởng thành, kế thừa tố chất, tăng nghề theo đúng mốc giây và phân trang sổ dân. Có thể chạy lại bằng `npm test` và hai bài kiểm thử trình duyệt/phòng chơi mô tả trong `README.md`.
