# Marchwater v3 — dân số theo nhóm tuổi và chế độ thử một người

Người chơi yêu cầu tuổi 0–19 chỉ tiêu thụ nửa khẩu phần, tuổi 20–59 có năng lực cao nhất, tuổi 60–80 giảm dần năng lực lao động, chiến đấu và khẩu phần. Nhóm đạt 85 tuổi qua đời. Giai đoạn 80–84 báo trước để người chơi thay quân. Game cần mở được một mình để thử.

## Cách tính và các lựa chọn triển khai

- Một năm trong game bằng một phút ngoài đời. Tiến độ tạo thế hệ vẫn cần 20 năm cư trú. Dân và quân ngoài thành vẫn lớn tuổi, trong khi đồng hồ cư trú dừng. Dân có thể làm việc và trở thành cha mẹ từ 20 tuổi. Hai người trưởng thành ở trong thành và đủ lương, nước là điều kiện sinh con.
- Một nhóm năm sinh có chung tuổi. Sổ nhóm cho biết số dân và quân theo năm sinh. Máy chủ giữ hồ sơ nghề và tố chất hiện có, tuổi được suy ra từ năm sinh chung. Các lần phân công, tuyển, chia quân và đổ bộ chia người theo tỷ lệ nhóm tuổi trong nguồn đủ điều kiện, làm tròn để đúng tổng quân số được yêu cầu.
- Trẻ dùng 50% khẩu phần thức ăn và nước, chưa làm việc hay nhập ngũ. Tuổi 20–59 dùng trọn khẩu phần. Từ tuổi 60 năng lực và khẩu phần giảm 2 điểm phần trăm mỗi năm, đạt 80% ở 70 tuổi và 60% ở 80 tuổi. Mình chọn giữ 60% trong 5 năm cảnh báo. Nhóm qua đời khi đạt 85 tuổi kể cả lúc đang ở ngoài thành.
- Cảnh báo xuất hiện trong **Reports** khi nhóm đạt 80 và trong **Forces** chừng nào đội còn thành viên ở nhóm 80–84. Khi toàn đội qua đời, đội và trạng thái nhập vai đội đó kết thúc. Nhóm tuổi làm giảm hiệu suất thực tế, sức đánh và sức phòng thủ, ảnh hưởng lượng lương nước tiêu hao theo kỳ.
- **Solo Dev Test** dùng một ghế, mở ván khi người đó chọn đất. Ván thử có nút tua 1 hoặc 5 năm, không dùng giới hạn thời lượng của phòng multiplayer. Không có đối thủ AI trong chế độ này. Tua thời gian chạy cùng các luật mô phỏng thường.

## Kết quả kiểm tra

Mô phỏng có đủ lương nước, bắt đầu từ 24 dân và không nhận nhập cư, đạt 340 dân ở năm 80, 2.456 ở năm 140, 4.734 ở năm 160 và 9.128 ở năm 180. Số dân phản ánh số sinh và tử trong mô hình game. Các kiểm tra xác nhận khẩu phần theo nhóm, phân chia tuổi khi lập và chia quân, sát thương giảm ở tuổi 70, cảnh báo tuổi 80, tử vong ở tuổi 85 và mở ván thử một người.
