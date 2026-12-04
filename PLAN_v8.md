# Marchwater v8 — điều khiển trực tiếp trên bản đồ

## Thiết kế đã chốt

- Lấy thao tác chọn, khoanh nhóm, lệnh chuột phải và xem trước vị trí xây từ [hướng dẫn Age of Empires IV](https://news.xbox.com/en-us/2021/10/22/age-of-empires-iv-hotkeys-revealed/). Tham khảo luồng chuyển từ thành ra bản đồ và đổi lệnh giữa đường trong [mô tả Rise of Kingdoms của Lilith Games](https://apps.apple.com/us/app/rise-of-kingdoms/id1354260888).
- Giới hạn zoom gần theo cây cao khoảng 2,1 đơn vị hiển thị, tương ứng khoảng 1/8 chiều cao khung nhìn. Giới hạn xa tính theo biên bản đồ, cao độ và tỉ lệ khung hình. Cuộn bám con trỏ rồi kéo về tâm ở gần mức toàn bản đồ. Kéo trái bình thường để khoanh. Nhấp trái rồi giữ và kéo ở lần nhấn thứ hai để pan. Hai lần nhấn cách tối đa 300 ms và 6 px. Chuột giữa kéo, Alt + kéo xoay, Esc hủy. Khi thoát góc chỉ huy, trở lại camera trước đó.
- Thành là một đối tượng chọn duy nhất. Khi khung có cả thành và đội bên ngoài, ưu tiên đội bên ngoài. Shift cho thêm hoặc bỏ đội. Chọn thành rồi dùng March, chọn binh chủng hoặc nghề, số người, phương tiện và vật tư, sau đó bấm điểm đến. All adults huy động người từ 20 tuổi trở lên. Trẻ em ở lại. Thành viên rời vùng cư trú tạm dừng tích thời gian sinh thế hệ.
- Chuột phải điều nhóm. Máy chủ xét từng đội theo loại địa hình. Hai đạo bộ binh cùng lệnh nhóm tự nhập khi đường gặp nhau, kể cả tại đích. Tách quân bảo toàn thành viên, nghề, thế hệ và hành trang. Cánh tách được chọn để nhận lệnh riêng.
- Build mở bảng hình công trình. Rê chuột xem dấu chân xanh hoặc đỏ và lý do. Bấm trái để xác nhận, nhấp phải hoặc Esc để hủy. Làng tự mọc các nhà nhỏ trong khu Housing đặt trên bản đồ. Mỗi công trình có dấu chân. Tường đặt theo hai đầu, xem chi phí, lối hở và chỗ nối. Máy chủ dùng địa hình và các đoạn hoàn thành để chặn đường và xác định vùng phòng thủ.
- Mở làng bằng đoàn dân trưởng thành. Mỗi nơi có kho, cư dân, công trình, mùa vụ và đồn trú riêng. Đi thực địa để vận chuyển hàng và chuyển dân. Trong Conquest, phe còn thành vẫn chơi tiếp và bị loại khi mất thành cuối.

## Thứ tự tích hợp

1. Camera, cử chỉ chuột và nhận diện thành, đội bên ngoài.
2. Xuất đoàn, lệnh nhóm, nhập, tách và dấu đường.
3. Mặt bằng, xem trước, hàng đợi thợ, tường, cổng và vòng phòng thủ.
4. Lập làng, tiếp tế, chiếm thành, kiểm thử phòng và gói phát hành riêng.

Mã thành hiện dùng tọa độ trung tâm đã được máy chủ chấp nhận. Các lệnh nhiều đội mang một mã đi chung. Công trình đặt qua Map Commands mang các tọa độ chiếm đất, và tường mang hai đầu đoạn. Máy chủ kiểm tra quyền sở hữu, tuyên bố mặt bằng và đường đi, đồng thời lọc phần đối phương theo tầm nhìn.
