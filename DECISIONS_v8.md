# Marchwater v8 — thay đổi, mặc định và cách kiểm tra

## Điều khiển

- Click trên bản đồ để chọn thành hoặc đội bên ngoài. Kéo khung ưu tiên nhóm cơ động. Click phải để đổi đích. Nhấp rồi giữ chuột trái ở lần thứ hai để kéo bản đồ. Double-click thả để đưa điểm đó về tâm với cùng mức zoom.
- Khi thành được chọn, March và Build có trên thanh lệnh bản đồ. Dân từ 20 tuổi có thể đi cùng. Quân và dân đã dừng trong ranh thành được gom về UI thành. Đoàn hậu cần đã tới thành có mục Cargo. Có thể dỡ hàng hoặc định cư người của đoàn.
- Mô hình xem trước trùng tọa độ và diện tích với lệnh xây. Thợ xây tiêu vật tư dần theo tiến độ. Bến phải có bờ và vùng nước nối tiếp. Tường dùng bước nối theo bốn hướng và có thể nối vào vách núi hoặc cổng. Cổng của đối phương chặn đường đi. Khi một đoạn bị phá, bộ tìm đường và kết quả khép kín được tính lại.
- Làng mới cần 4 người trưởng thành, 24 gỗ và 4 đá, cách trung tâm thành khác ít nhất 28 bước. Chi phí tường là 2 gỗ và 3 đá mỗi ô chiếm đất. Phạm vi đặt công trình thường là 12 bước tính từ trung tâm. Phạm vi kiểm tra tường và lối thoát là 96 bước. Đây là các mặc định cân bằng của v8.
- V7 chạy riêng trên cổng 2573. Bản mới dùng 2574. Ván đang chơi trên một tiến trình giữ theo phiên bản máy chủ đã tạo phòng.

## Xác minh

- Kiểm thử mô phỏng chạy với npm test. Ca mới bao gồm nhập và tách bảo toàn dân, lương và nước, kiểm tra trùng dấu chân xây dựng, thung lũng có hai đoạn tường và khe hở, lập làng, chuyển lương và mất từng thành trong Conquest.
- Kiểm tra Chrome chạy qua thao tác thật gồm mở Build, hiện mô hình trước khi đặt, xếp hàng xây, March, khung chọn thành lẫn đội ngoài, kéo camera bằng lần nhấn thứ hai và Solo Dev Test. Bộ kiểm tra phòng chạy cả ba chế độ thắng và dùng tối đa tám máy khách qua loopback.
- So với phép đo v7, cùng phép kiểm tra zoom chạy trên Chrome SwiftShader với cửa sổ 1280 × 800. Bản 384, 576 và 768 đều vẽ lại 12/12 lần ngay khung kế tiếp. Trung vị lần lượt khoảng 75, 68 và 65 ms, đo bằng cách ép vẽ và đọc pixel. Đây là số đo trên máy kiểm thử.
