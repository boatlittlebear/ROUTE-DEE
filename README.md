# Route-Dee - Smart Shopping Navigation

แอปพลิเคชันช่วยนำทางการช็อปปิ้งในร้านค้าแบบ AR พร้อมระบบเส้นทางที่เหมาะสม

## Features

- 🗺️ แผนที่ร้านค้าแบบ interactive
- 🧭 นำทางแบบ AR พร้อมลูกศรชี้ทาง
- 📍 Mini-map แสดงตำแหน่งแบบ real-time
- 📊 Progress bar แสดงความคืบหน้า
- 🎯 จุดมาร์คสินค้าที่ต้องเก็บ
- 🔥 คำนวณระยะทาง เวลา และแคลอรี่
- 🎁 โปรโมชั่นพิเศษตามโซน
- 🔍 ค้นหาและกรองสินค้า

## Tech Stack

- HTML5 Canvas
- Vanilla JavaScript
- CSS3 Animations
- Jest (Testing)

## Getting Started

### เปิดแอพ

เปิดไฟล์ `index.html` ในเบราว์เซอร์

หรือใช้ local server:
```bash
npx serve .
```

### รัน Tests

```bash
npm test
```

## How to Use

1. **เลือกสินค้า** - เลือกสินค้าที่ต้องการซื้อจากหน้าแรก
2. **Optimize Route** - กดปุ่มเพื่อคำนวณเส้นทางที่เหมาะสม
3. **Start Navigation** - เริ่มนำทางแบบ AR
4. **เดินตามเส้นทาง** - ติดตามลูกศรและ mini-map
5. **Got it** - กดเมื่อถึงสินค้าแต่ละชิ้น
6. **Summary** - ดูสรุปการช็อปปิ้ง

## Project Structure

```
.
├── index.html          # หน้าหลัก
├── main.js            # Logic หลัก
├── style.css          # Styles
├── package.json       # Dependencies
└── README.md          # เอกสาร
```

## License

MIT
