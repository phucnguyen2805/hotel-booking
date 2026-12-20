# Scripts CSDL - Hotel Booking

Dữ liệu seed lấy theo file `backup-hotel-booking.json`.

## 1. DynamoDB

### Tạo bảng
```bash
# scripts/dynamodb/create-table.txt
aws dynamodb create-table ... --endpoint-url http://localhost:8000
```
Hoặc tạo bằng NoSQL Workbench:
- Table: `HotelBooking`
- PK (S), SK (S)
- GSI1: GSI1PK (S), GSI1SK (S), Projection ALL

### Seed dữ liệu
**Cách khuyến nghị (qua app):**
1. Đặt file `backup-hotel-booking.json` cùng thư mục chạy app
2. Đăng nhập admin
3. Admin → Backup / Restore → **Restore**

**Hoặc API:**
```
POST /admin/restore?userId=A001
```

**Hoặc seed hotel/room mẫu:**
```
POST /admin/seed?userId=A001
```

File hỗ trợ:
- `dynamodb/create-table.txt` — tạo bảng
- `dynamodb/seed-data.json` — toàn bộ item (JSON)
- `dynamodb/seed-data.txt` — lệnh put-item AWS CLI
- `dynamodb/backup-hotel-booking.json` — file restore của app

### Tài khoản sau khi restore
| Email | Password | Role |
|-------|----------|------|
| admin@example.com | admin123 | ADMIN |
| vanb@gmail.com | 123456 | CUSTOMER |
| nguyenvana@gmail.com | 123456 | CUSTOMER |
| levanc@gmail.com | 123456 | CUSTOMER |
| phamthid@gmail.com | 123456 | CUSTOMER |
| vanb@example.com | 123456 | CUSTOMER (locked) |

## 2. MongoDB

```bash
mongosh < scripts/mongodb/init.js
```

Collections:
- `reviews` — đánh giá khách sạn
- `hotel_feedbacks` — góp ý

## 3. Redis

```bash
redis-cli < scripts/redis/demo.txt
# hoặc mở redis-cli rồi dán từng lệnh
```

Lưu:
- `cache:hotels:*` — cache (TTL 5 phút)
- `leaderboard:hotels` — xếp hạng (ZSET)
- `otp:*` — OTP (TTL 5 phút)

API app:
- POST `/redis/leaderboard/{hotelId}`
- GET `/redis/leaderboard/top`
- POST `/redis/otp/send?email=...`
- POST `/redis/otp/verify?email=...&otp=...`
- POST/GET `/redis/cache?key=...`
