# 🏃 Running Fitness Dashboard

Personal training dashboard theo phong cách TrainingPeaks / Coros — theo dõi **CTL / ATL / TSB (PMC Chart)**, **Running Fitness Score**, và **Race Predictor** cho nhiều mục tiêu (Race A/B/C).

Chạy hoàn toàn local (static HTML), dữ liệu từ **Coros** và/hoặc **Strava**.

---

## Tính năng

- **Running Fitness Score (0–100)** — tổng hợp từ 4 thành phần: Nền aerobic (CTL), Xu hướng (CTL growth), Tính đều đặn (hit kế hoạch), Hồi phục (TSB + HRV).
- **PMC Chart** — CTL/ATL/TSB tính từ Training Load, có projection theo kế hoạch tới race day.
- **Race Targets A/B/C** — đặt nhiều mục tiêu, Race A hiển thị ưu tiên ở Tổng quan. Mỗi race có khoảng thời gian mục tiêu (nhanh nhất → an toàn) và dự báo giờ về đích.
- **Race Predictor** — điểm Fitness (60) + Form (25) + Kinh nghiệm (15), kèm breakdown chi tiết.
- **Chọn nguồn dữ liệu** — Coros / Strava / cả hai (ưu tiên đầy đủ dữ liệu, gắn cờ nguồn từng hoạt động).
- **Custom tên dashboard**.
- **Analytics** — Data Comparison chart nhiều chỉ số (sleep, stress, steps, HRV...).

---

### Coros (khuyên dùng — không cần mạng)
Nhắn Claude: **"Export Coros JS cho dashboard"** → thay file `coros_data.js`.
## Cấu trúc

```
running-fitness/
├── index.html              # Dashboard chính
├── analytics.html          # Data Comparison
├── coros_data.js           # Dữ liệu Coros (cập nhật qua Claude)
├── start_server.bat        # Chạy server (Windows, có cửa sổ)
├── start_server_hidden.vbs # Chạy ẩn + auto-start
└── start_server.sh         # Mac/Linux
```

---

## Ghi chú kỹ thuật

- CTL = 42-day EMA, ATL = 7-day EMA của Training Load (Coros native khi có, hoặc TSS ước tính từ Strava).
- Race Predictor là ước lượng tham khảo, không thay thế đánh giá của HLV.
- Tất cả tính toán chạy client-side, không gửi dữ liệu đi đâu (trừ gọi Strava API khi bật).
