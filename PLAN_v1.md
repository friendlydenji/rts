# Marchwater — kế hoạch bản chơi đầu tiên

## Ván chơi
Game RTS 3D bằng tiếng Anh trên trình duyệt máy tính, phòng riêng 2–8 người. Chủ phòng đặt dân số chung, chế độ thắng, bản đồ khung và mã sinh bản đồ. Mỗi người chọn một vùng đất còn trống. Mỗi phe bắt đầu với dân chưa có nghề và hạt giống. Lương thực, nước, vật liệu, công trình và quân đều bắt đầu từ 0.

## Từ khai hoang đến chiến dịch
1. Dân lấy nước, hái lượm, đánh cá, lấy gỗ và đá. Người chơi chọn đất gieo hạt, phân công người chăm ruộng và chọn phần thu hoạch để ăn hoặc làm giống. Có thể dựng kho đầu tiên khi dân đã lấy đủ vật liệu.
2. Người chơi chọn loại công trình và thứ tự xây. Dân tự chọn vị trí trong làng. Người chơi đặt ruộng, đồn canh và kho dã chiến. Thợ rèn, thợ chế tạo pháo và thợ đóng thuyền làm việc trong xưởng tương ứng.
3. Nghề thành thạo, việc đang làm và tiến độ học được theo dõi cho từng người. Dân mới học rèn bắt đầu 80%, lính đổi sang rèn 50%, đạt nghề sau khoảng 1–2 năm làm việc. Binh chủng gồm bộ, cung, kỵ, pháo, trinh sát và thợ lặn. Huấn luyện quân cần trại và trang bị.
4. Mọi người tiêu hao lương và nước theo kỳ. Quân mang khẩu phần riêng. Đoàn vận tải cần đến nơi và giao hàng. Kho dã chiến và thuyền hỗ trợ hành quân. Mặt trận vẫn tiếp tục khi người chơi nhập vai tướng ở một trận khác.
5. Tạo bản đồ từ ba khung lưu vực sông, ven biển và thung lũng lạnh. Thời tiết theo mùa và vùng tác động tới sản xuất, nước và vận tốc. Trình tạo bản đồ tùy chỉnh dành cho giai đoạn sau.

## Cổng thành và tình báo
- Người ngoài có thể ghé cổng thường xuyên. Đoàn định cư tự nhiên thường có một người, đôi khi hai. Máy chủ tính xác suất, quy mô và hạn mức năm theo cùng quy tắc cho các vùng có cùng điều kiện địa lý. Các phe có lượt xét riêng. Từ chối không làm tăng hạn mức.
- Một lần xét độ hiếm quyết định đoàn có mang điều đặc biệt hay không. Nếu có, chọn trong các khả năng gồm giống cây, vật nuôi, kỹ thuật, tố chất, dịch bệnh và nội gián ngẫu nhiên. Hạt mới cần gieo, vật nuôi phải được nuôi giữ để nhân đàn. Con có thể thừa hưởng tố chất và chỉ làm việc khi đủ tuổi.
- Đoàn do người chơi phái đi dùng dân số thật, mất quyền điều khiển và tầm nhìn ngay khi khởi hành. Người nhận nhìn thấy một đoàn đến cổng như bình thường. Thành công trả về đúng một người cùng tin tại thời điểm quan sát. Thành phát hiện vụ việc biết phe gửi, phe gửi mất người và bản tin. Đoàn này không dùng hạn mức tự nhiên.
- Sương mù giới hạn tin quân sự. Toán chibi đại diện cho đội hình. Đồn gần báo được binh chủng, trinh sát mới cung cấp khoảng quân số. Một cánh nằm ngoài vùng quan sát có thể vắng mặt hoàn toàn.

## Kết quả và nghiệm thu
Một mùa 2 phút, một năm 8 phút, một ván mặc định 80 phút. Chủ phòng chọn giữ kinh đô liên tục 8 phút, chinh phục các trung tâm phe hoặc tích điểm lãnh thổ cuối mùa. Cho phép đầu hàng. Khi hết giờ, so tổng thời gian giữ kinh đô, số trung tâm sở hữu hoặc điểm lãnh thổ tùy chế độ. Đồng điểm thì hòa.

Bàn giao mã TypeScript, giao diện Three.js, máy chủ Colyseus, hướng dẫn mở phòng và kiểm thử. Kiểm tra từ dân số 0 chuyên gia đến vụ đầu và chiến đấu, hạn mức và xác suất nhập cư, bí mật đoàn do thám, tiếp tế bị chặn, hai mặt trận, đủ 8 chỗ, vào lại, ba điều kiện thắng và hòa. Phân biệt kết quả mô phỏng, kết nối WebSocket, trình duyệt tự động và chơi thử bằng người thật.
