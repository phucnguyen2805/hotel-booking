// MongoDB seed - reviews & hotel_feedbacks
// Chạy: mongosh < scripts/mongodb/init.js
// hoặc dán vào MongoDB Compass > mongosh

use hotel_booking;

// Xóa dữ liệu cũ (tùy chọn)
db.reviews.deleteMany({});
db.hotel_feedbacks.deleteMany({});

db.createCollection("reviews");
db.createCollection("hotel_feedbacks");

// Reviews mẫu (khớp hotel/user trong backup DynamoDB)
db.reviews.insertMany([
  {
    hotelId: "H01",
    userId: "U7073FA",
    userName: "Nguyễn Văn A",
    stars: 5,
    comment: "Phòng sạch sẽ, view biển đẹp, nhân viên nhiệt tình.",
    status: "approved",
    createdAt: new Date("2026-12-15T08:00:00Z")
  },
  {
    hotelId: "H01",
    userId: "UDFA5C2",
    userName: "Nguyen Van B",
    stars: 4,
    comment: "Vị trí thuận tiện, giá hợp lý. Bữa sáng hơi ít món.",
    status: "approved",
    createdAt: new Date("2026-12-16T09:30:00Z")
  },
  {
    hotelId: "H02",
    userId: "U38D978",
    userName: "Lê Văn C",
    stars: 5,
    comment: "Khách sạn 5 sao đúng nghĩa, dịch vụ chuyên nghiệp.",
    status: "approved",
    createdAt: new Date("2026-12-17T10:00:00Z")
  },
  {
    hotelId: "H03",
    userId: "U7073FA",
    userName: "Nguyễn Văn A",
    stars: 4,
    comment: "Gần phố cổ, đi bộ tiện. Phòng hơi nhỏ nhưng ấm cúng.",
    status: "approved",
    createdAt: new Date("2026-12-18T11:15:00Z")
  },
  {
    hotelId: "H04",
    userId: "U211242",
    userName: "Phạm Thị D",
    stars: 5,
    comment: "Resort đẹp, hồ bơi lớn, phù hợp gia đình.",
    status: "approved",
    createdAt: new Date("2026-12-19T14:00:00Z")
  },
  {
    hotelId: "H05",
    userId: "UDFA5C2",
    userName: "Nguyen Van B",
    stars: 3,
    comment: "Không khí Đà Lạt dễ chịu, nhưng WiFi yếu.",
    status: "approved",
    createdAt: new Date("2026-12-19T16:20:00Z")
  },
  {
    hotelId: "H02",
    userId: "U211242",
    userName: "Phạm Thị D",
    stars: 4,
    comment: "Phòng rộng, view đẹp về phía sông Sài Gòn.",
    status: "approved",
    createdAt: new Date("2026-12-20T07:00:00Z")
  },
  {
    hotelId: "H04",
    userId: "U38D978",
    userName: "Lê Văn C",
    stars: 5,
    comment: "Bãi biển gần, đồ ăn sáng phong phú.",
    status: "approved",
    createdAt: new Date("2026-12-20T08:30:00Z")
  }
]);

// Feedback / góp ý
db.hotel_feedbacks.insertMany([
  {
    hotelId: "H01",
    userId: "U7073FA",
    content: "Nên bổ sung thêm dịch vụ đưa đón sân bay.",
    createdAt: new Date("2026-12-15T12:00:00Z")
  },
  {
    hotelId: "H02",
    userId: "U38D978",
    content: "Spa rất tốt, sẽ quay lại lần sau.",
    createdAt: new Date("2026-12-17T15:00:00Z")
  },
  {
    hotelId: "H03",
    userId: "U7073FA",
    content: "Nên cải thiện WiFi ở các tầng trên.",
    createdAt: new Date("2026-12-18T18:00:00Z")
  },
  {
    hotelId: "H04",
    userId: "U211242",
    content: "Hồ bơi trẻ em nên có nhân viên trông coi.",
    createdAt: new Date("2026-12-19T20:00:00Z")
  },
  {
    hotelId: "H05",
    userId: "UDFA5C2",
    content: "Lò sưởi trong phòng rất tiện vào buổi tối.",
    createdAt: new Date("2026-12-19T21:00:00Z")
  }
]);

print("===== MongoDB seed OK =====");
print("reviews: " + db.reviews.countDocuments());
print("hotel_feedbacks: " + db.hotel_feedbacks.countDocuments());
