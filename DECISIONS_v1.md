# Marchwater — câu hỏi, quyết định và kết quả triển khai

| Chủ đề đã trao đổi | Người dùng chọn | Cách triển khai và lý do |
|---|---|---|
| Thế giới chạy bao lâu? | Một ván trong một buổi trên trình duyệt máy tính | Phòng riêng 2–8 người. Máy chủ chạy đồng hồ chung, một mùa 120 giây. |
| Thế nào là thắng? | Cả ba chế độ và được đầu hàng | Chọn chế độ trong phòng. Xét đồng hồ, quyền kiểm soát hay điểm lãnh thổ trên máy chủ. |
| Khởi đầu với gì? | Chọn đất, dân và hạt giống. Không có kho hoặc lương thực sẵn | Nguồn nước, thức ăn tự nhiên, cây và đá quanh vùng xuất phát giúp khai hoang được. |
| Dân số và xây dựng | Chủ phòng đặt số dân chung. Chọn công trình, dân tự bố trí | Ruộng, đồn canh, kho dã chiến có vị trí do người chơi chọn. |
| Đổi nghề, dinh dưỡng, di truyền | Đào tạo có thời gian, quân mang theo và nhận tiếp tế, có tố chất cá nhân và đời sau | Theo dõi nghề, tuổi, cha mẹ, công việc, tiến độ và khẩu phần. |
| Tình báo chiến trường | Sương mù, đồn gần thấy loại, trinh sát ước lượng số | Máy chủ chiếu dữ liệu riêng cho từng phe. Báo cáo có vị trí và thời gian. |
| Điều hành nhiều chiến trường | Nhập vai tướng tùy chọn | Camera theo vị trí đội của tướng. Lệnh trên các mặt trận khác tiếp tục chạy. |
| Người ngoài mang gì? | Có thể mang hạt giống và vật nuôi mới. Mọi kết quả đặc biệt đều hiếm | Một xác suất chung trước khi chọn phần thưởng hoặc rủi ro, để bổ sung vật phẩm không làm tăng tổng độ hiếm. |
| Công bằng cho người chơi | Đoàn nhỏ và cơ hội bằng nhau tại vùng tương đương | Lượt xét độc lập, hạn mức mỗi năm áp dụng cho số người được đề nghị nhận, kể cả khi từ chối. Gửi dân đi do thám không làm giảm cơ hội của phe nhận. |
| Đoàn do thám | Không biết đoàn thuộc địch hay là dân di cư. Phe gửi bỏ quyền quản lý | Cổng nhận cùng loại bản ghi cho mọi đoàn. Giao diện bỏ số lượt tự nhiên đã dùng để tránh hé lộ nguồn gốc. |
| Thành công hoặc bị phát hiện | Thành công nhận đúng một người. Phát hiện thì thành biết phe gửi | Bản tin được gửi khi người báo tin tới nơi. Bị lộ mất cả đoàn và tin. |
| Phạm vi bản đầu | Đủ hệ thống, đồ họa tạm, bối cảnh hư cấu có pháo thuốc súng | Chơi trên địa hình 3D với mô hình chibi. Trình dựng bản đồ tùy chỉnh ở giai đoạn sau. |

## Giá trị thử nghiệm do người triển khai chọn
- Chủ phòng đặt 8–120 dân, mặc định 24. Một người ban đầu mang một đơn vị hạt giống.
- Mỗi 60 giây xét lượt đến với thành đã dựng cổng. Xác suất cơ sở 36%, cộng 7 điểm phần trăm cho mỗi điều kiện tiếp cận đường bộ và đường sông. Nếu chưa chạm hạn mức, xác suất đoàn định cư có thêm người thứ hai là 16%, còn phụ thuộc số chỗ còn lại.
- Hạn mức năm là số nguyên làm tròn lên của 12% dân khởi đầu. Với 24 dân, mỗi phe được đề nghị nhiều nhất 3 dân tự nhiên một năm. Có thể tiếp tục có thương nhân khi hết hạn mức. Xác suất một đoàn tự nhiên có chuyện đặc biệt là 5,5%.
- Bản đầu dùng lúa mạch đen và cừu làm giống mới, cùng một mẫu kỹ thuật xưởng và một tố chất khéo tay. Có thể dưỡng ngựa trong chuồng để trang bị kỵ binh.
- Trẻ đủ 16 tuổi mới được làm việc. Người mới trưởng thành có giá trị ngay, còn một ván 10 năm thường chỉ quan sát được thế hệ con ở tuổi nhỏ.
- Máy chủ giữ ván trong RAM và giữ ghế để kết nối lại trong 120 giây. Các giá trị trên dành cho chơi thử và cân bằng tiếp.

## Bằng chứng
Bộ kiểm thử trong thư mục `tests/` kiểm tra luật mô phỏng, các máy khách Colyseus độc lập và hai phiên Chrome tự động. Kết quả và cách chạy lại được ghi trong `README.md`.
