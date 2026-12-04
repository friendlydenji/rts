# Marchwater v7 — zoom, rừng và ruộng

Người chơi phản ánh cuộn để phóng to bị trễ, cây phân bố quá thưa và muốn cảnh tự nhiên hơn phong cách chibi. Bản v7 nằm trong thư mục riêng để có thể mở lại v6.

## Thay đổi trong game

- Mỗi lần camera di chuyển, game yêu cầu vẽ ở khung kế tiếp. Ở v6, camera đã đổi sau khi cuộn nhưng ở màn hình chọn bản đồ có thể phải đợi sự kiện khác mới thấy khung hình mới.
- Địa hình chia thành vùng 32 × 32 để bỏ qua vùng ngoài khung nhìn. Từ xa game giảm chi tiết mặt đất. Camera ở gần mới tải các cụm cây trong tầm nhìn, mỗi khung tải tối đa bốn cụm. Khi camera di chuyển liên tục và vẽ chậm, game tạm hạ độ phân giải rồi phục hồi khi dừng.
- Rừng có tán rộng, thông và cọ phân bố theo loại bản đồ, độ cao và mật độ bụi cây. Thân cây, màu lá, bóng ở gốc và lớp cỏ mặt đất tạo chi tiết ở góc nhìn gần. Tán cây dùng ảnh 2.5D quay theo camera. Khi nhìn toàn vùng, màu mặt đất cho biết diện tích rừng.
- Mỗi thửa hiện 8 hàng, mỗi hàng 17 cụm cây. Lúa đổi dáng theo bốn mức tăng trưởng. Thân, lá, bông và nền đất có rãnh đi theo chiều luống. Các hình này dùng giá trị tăng trưởng của thửa trong ván chơi. Nhân vật đại diện đã đổi sang tỉ lệ đầu và thân gần với người trưởng thành.
- Cuộn để zoom. Nhấp đúp vào địa hình để quan sát gần, chọn **Center** để về thành và **Whole map** để lấy lại góc toàn bản đồ.

## Phép đo trên Chrome

River Basin, seed 76392, cửa sổ 1280 × 800, kết xuất bằng phần mềm SwiftShader. Đo lần lượt từng phiên. Lượt đầu cuộn 12 lần ở màn hình chọn bản đồ và đếm số lần có lệnh vẽ vào khung kế tiếp. Lượt đo thời gian đưa camera về giữa, cuộn và đọc một pixel để chờ vẽ xong. Bỏ ba mẫu khởi động, giữ 20 mẫu. Thời gian có cả thời gian chờ khung và đọc pixel. Phép này dùng để so hai bản trên máy kiểm thử.

| Bản | Cỡ bản đồ | Khung kế tiếp có vẽ | Thời gian trung vị | Phân vị 95 |
| --- | --- | --- | --- | --- |
| v6 | 384 × 384 | 0/12 | 628,4 ms | 645,4 ms |
| v7 | 384 × 384 | 12/12 | 67,9 ms | 79,3 ms |
| v7 | 768 × 768 | 12/12 | 68,7 ms | 77,1 ms |

Một lượt riêng trên rừng ven sông, quanh tọa độ (194, 99), dùng cửa sổ 1440 × 940 và cuộn liên tục. Trung vị là 96,7 ms, phân vị 95 là 105,3 ms, với 20 mẫu sau khởi động. Chưa đo trên GPU của người chơi.

Chạy lại bằng `npm run check:zoom` và `MAP_SIZE=768 npm run check:zoom`. Để đối chiếu v6 đang chạy trên cổng 2572, dùng `GAME_URL=http://127.0.0.1:2572 BASELINE=1 npm run check:zoom` từ thư mục v7.

## Ảnh và kiểm tra chức năng

- `woodland.png` chụp bờ sông có rừng hỗn hợp trên River Basin. `river-overview.png` chụp toàn bộ cùng bản đồ.
- `sown-fields.png` chụp sáu thửa được gieo trong Solo Dev Test. Khi chụp, thửa đầu đạt 80% và năm thửa còn lại vừa gieo.
- Đã chạy build, sáu bộ kiểm thử mô phỏng và địa hình, kiểm tra phòng qua kết nối cục bộ tới tám người, và kiểm tra trình duyệt với một ván hai người cùng một ván solo.

## Hình dùng trong game

Ba tệp trong `web/public/vegetation/` được tạo bằng công cụ sinh ảnh tích hợp cho bản này. Mô tả nguồn gồm một bộ tán sồi, thông và cọ tách nền nhìn chếch từ trên xuống (`canopy.webp`), ảnh mặt cỏ hoang nhìn thẳng từ trên xuống (`meadow.webp`), và ba cụm mạ, lúa xanh và bông chín tách nền (`cereal.webp`).
