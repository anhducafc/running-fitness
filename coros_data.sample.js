// ============================================================
// coros_data.sample.js  —  SAMPLE / PLACEHOLDER DATA
// ============================================================
// Đây là file MẪU để repo chạy được ngay mà KHÔNG lộ dữ liệu
// sức khỏe cá nhân. Dữ liệu bên dưới là số giả.
//
// CÁCH DÙNG:
//   1. Copy file này thành 'coros_data.js'
//   2. Nhắn Claude: "Export Coros JS cho dashboard" để lấy
//      dữ liệu Coros thật của bạn, rồi thay nội dung coros_data.js
//
// LƯU Ý: coros_data.js (dữ liệu thật) nên nằm trong .gitignore
//        nếu repo của bạn ở chế độ public.
// ============================================================

window.COROS = {
  meta: {
  "updated": "YYYY-MM-DD (sample)",
  "vo2max": 50,
  "runningLevel": 80,
  "thresholdPace": "5:00",
  "hrvBaseline": 55,
  "restingHR": 52,
  "recovery": {
    "pct": 85,
    "level": "Sample data"
  },
  "ctl": 60,
  "atl": 65,
  "tsb": -5,
  "loadRatio": 1.08,
  "loadStatus": "Optimized"
},

  load: {
  "2026-07-02": {
    "atl": 65,
    "ctl": 60,
    "ratio": 1.08,
    "status": "Optimized"
  },
  "2026-07-01": {
    "atl": 70,
    "ctl": 60,
    "ratio": 1.16,
    "status": "Optimized"
  },
  "2026-06-30": {
    "atl": 58,
    "ctl": 59,
    "ratio": 0.98,
    "status": "Maintaining"
  },
  "2026-06-29": {
    "atl": 55,
    "ctl": 59,
    "ratio": 0.93,
    "status": "Maintaining"
  },
  "2026-06-28": {
    "atl": 66,
    "ctl": 60,
    "ratio": 1.1,
    "status": "Optimized"
  },
  "2026-06-27": {
    "atl": 50,
    "ctl": 58,
    "ratio": 0.86,
    "status": "Maintaining"
  },
  "2026-06-26": {
    "atl": 54,
    "ctl": 58,
    "ratio": 0.93,
    "status": "Maintaining"
  },
  "2026-06-25": {
    "atl": 62,
    "ctl": 59,
    "ratio": 1.05,
    "status": "Optimized"
  },
  "2026-06-24": {
    "atl": 60,
    "ctl": 59,
    "ratio": 1.02,
    "status": "Optimized"
  },
  "2026-06-23": {
    "atl": 68,
    "ctl": 60,
    "ratio": 1.13,
    "status": "Optimized"
  },
  "2026-06-22": {
    "atl": 64,
    "ctl": 59,
    "ratio": 1.08,
    "status": "Optimized"
  },
  "2026-06-21": {
    "atl": 72,
    "ctl": 60,
    "ratio": 1.2,
    "status": "Optimized"
  },
  "2026-06-20": {
    "atl": 58,
    "ctl": 58,
    "ratio": 1.0,
    "status": "Maintaining"
  },
  "2026-06-19": {
    "atl": 55,
    "ctl": 57,
    "ratio": 0.96,
    "status": "Maintaining"
  }
},

  hrv: {
  "2026-07-02": 55,
  "2026-07-01": 56,
  "2026-06-30": 57,
  "2026-06-29": 58,
  "2026-06-28": 59,
  "2026-06-27": 60,
  "2026-06-26": 61,
  "2026-06-25": 62,
  "2026-06-24": 55,
  "2026-06-23": 56,
  "2026-06-22": 57,
  "2026-06-21": 58,
  "2026-06-20": 59,
  "2026-06-19": 60
},

  activities: [
  {
    "date": "2026-07-02",
    "name": "Easy Run",
    "type": "outdoor",
    "dist": 10.0,
    "dur_min": 60.0,
    "pace": "6:00",
    "hr": 135,
    "cal": 600,
    "tl": 70
  },
  {
    "date": "2026-07-01",
    "name": "Interval Run",
    "type": "outdoor",
    "dist": 12.0,
    "dur_min": 72.0,
    "pace": "6:00",
    "hr": 150,
    "cal": 720,
    "tl": 120
  },
  {
    "date": "2026-06-30",
    "name": "Easy Run",
    "type": "outdoor",
    "dist": 10.0,
    "dur_min": 62.0,
    "pace": "6:12",
    "hr": 132,
    "cal": 580,
    "tl": 65
  },
  {
    "date": "2026-06-28",
    "name": "Long Run",
    "type": "outdoor",
    "dist": 20.0,
    "dur_min": 130.0,
    "pace": "6:30",
    "hr": 138,
    "cal": 1200,
    "tl": 180
  },
  {
    "date": "2026-06-27",
    "name": "Recovery Run",
    "type": "outdoor",
    "dist": 8.0,
    "dur_min": 52.0,
    "pace": "6:30",
    "hr": 125,
    "cal": 450,
    "tl": 50
  },
  {
    "date": "2026-06-25",
    "name": "Tempo Run",
    "type": "outdoor",
    "dist": 12.0,
    "dur_min": 66.0,
    "pace": "5:30",
    "hr": 152,
    "cal": 700,
    "tl": 110
  },
  {
    "date": "2026-06-23",
    "name": "Easy Run",
    "type": "outdoor",
    "dist": 10.0,
    "dur_min": 61.0,
    "pace": "6:06",
    "hr": 133,
    "cal": 590,
    "tl": 63
  },
  {
    "date": "2026-06-21",
    "name": "Trail Run",
    "type": "trail",
    "dist": 18.0,
    "dur_min": 150.0,
    "pace": "8:20",
    "hr": 140,
    "cal": 1400,
    "tl": 220
  },
  {
    "date": "2026-06-20",
    "name": "Easy Run",
    "type": "outdoor",
    "dist": 10.0,
    "dur_min": 60.0,
    "pace": "6:00",
    "hr": 130,
    "cal": 560,
    "tl": 60
  },
  {
    "date": "2026-06-18",
    "name": "Medium Run",
    "type": "outdoor",
    "dist": 15.0,
    "dur_min": 90.0,
    "pace": "6:00",
    "hr": 138,
    "cal": 880,
    "tl": 95
  }
],

  daily: {
  "2026-07-02": {
    "sleepScore": 75,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 30,
    "steps": 12000,
    "cal": 700,
    "exMin": 60
  },
  "2026-07-01": {
    "sleepScore": 76,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 31,
    "steps": 12300,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-30": {
    "sleepScore": 77,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 32,
    "steps": 12600,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-29": {
    "sleepScore": 78,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 33,
    "steps": 12900,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-28": {
    "sleepScore": 79,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 34,
    "steps": 13200,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-27": {
    "sleepScore": 80,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 35,
    "steps": 13500,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-26": {
    "sleepScore": 81,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 36,
    "steps": 13800,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-25": {
    "sleepScore": 82,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 37,
    "steps": 14100,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-24": {
    "sleepScore": 83,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 38,
    "steps": 14400,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-23": {
    "sleepScore": 84,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 39,
    "steps": 14700,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-22": {
    "sleepScore": 85,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 30,
    "steps": 15000,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-21": {
    "sleepScore": 86,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 31,
    "steps": 15300,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-20": {
    "sleepScore": 87,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 32,
    "steps": 15600,
    "cal": 700,
    "exMin": 60
  },
  "2026-06-19": {
    "sleepScore": 88,
    "sleepMin": 420,
    "deepMin": 70,
    "remMin": 90,
    "stress": 33,
    "steps": 15900,
    "cal": 700,
    "exMin": 60
  }
},

  plannedSessions: [
    { date: "2026-07-01", type: "Interval Run", dist: 12.0, duration: 72, load: 120 }
  ]
};
