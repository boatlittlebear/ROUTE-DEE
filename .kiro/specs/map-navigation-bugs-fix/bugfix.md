# Bugfix Requirements Document

## Introduction

แอปพลิเคชันแมพช้อปปิ้งมีบัค 3 จุดที่ส่งผลต่อประสบการณ์การใช้งานของผู้ใช้ในการนำทางภายในร้าน:

1. **Path การเดินไม่แสดงในแมพ**: เมื่อผู้ใช้กด "Optimize Route" และเข้าสู่หน้า Map Hub แล้ว เส้นทางการเดิน (fullVisualPath) ถูกสร้างขึ้นแล้วแต่ไม่ถูกวาดบน canvas ทำให้ผู้ใช้ไม่เห็นเส้นทางที่ต้องเดิน

2. **ไม่มีแมพเล็กๆแสดงแบบเรียลไทม์ตอนเดิน**: เมื่อผู้ใช้อยู่ในหน้า AR Navigation (กำลังเดิน) ไม่มีแมพเล็กๆที่มุมหนึ่งของหน้าจอแสดงตำแหน่งปัจจุบันและเส้นทางแบบเรียลไทม์ ทำให้ผู้ใช้ไม่สามารถเห็นภาพรวมของตำแหน่งตัวเองได้

3. **โปรโมชั่นไม่เด้งขึ้นมา**: เมื่อผู้ใช้เดินผ่านจุดที่สนใจ (zones ที่มีโปรโมชั่น) modal โปรโมชั่นควรจะเด้งขึ้นมาแต่ไม่ทำงาน ทำให้ผู้ใช้พลาดโปรโมชั่นพิเศษ

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN ผู้ใช้กด "Optimize Route" และเข้าสู่หน้า Map Hub THEN ระบบไม่แสดงเส้นทางการเดิน (path) บน canvas แม้ว่า fullVisualPath ถูกสร้างขึ้นแล้ว

1.2 WHEN ผู้ใช้อยู่ในหน้า AR Navigation และกำลังเดินไปยังจุดหมาย THEN ระบบไม่แสดงแมพเล็กๆที่แสดงตำแหน่งปัจจุบันและเส้นทางแบบเรียลไทม์

1.3 WHEN ผู้ใช้เดินถึงจุดหมาย (zone) ที่มีโปรโมชั่น THEN ระบบไม่แสดง modal โปรโมชั่นเด้งขึ้นมา

### Expected Behavior (Correct)

2.1 WHEN ผู้ใช้กด "Optimize Route" และเข้าสู่หน้า Map Hub THEN ระบบ SHALL แสดงเส้นทางการเดิน (path) บน canvas โดยใช้ข้อมูลจาก fullVisualPath ที่ถูกสร้างขึ้น

2.2 WHEN ผู้ใช้อยู่ในหน้า AR Navigation และกำลังเดินไปยังจุดหมาย THEN ระบบ SHALL แสดงแมพเล็กๆที่มุมหนึ่งของหน้าจอที่แสดงตำแหน่งปัจจุบันของผู้ใช้และเส้นทางแบบเรียลไทม์

2.3 WHEN ผู้ใช้เดินถึงจุดหมาย (zone) ที่มีโปรโมชั่น THEN ระบบ SHALL แสดง modal โปรโมชั่นเด้งขึ้นมาพร้อมรายละเอียดโปรโมชั่น

### Unchanged Behavior (Regression Prevention)

3.1 WHEN ผู้ใช้เลือกสินค้าและกด "Optimize Route" THEN ระบบ SHALL CONTINUE TO คำนวณเส้นทางที่เหมาะสมที่สุดโดยใช้ TSP algorithm

3.2 WHEN ผู้ใช้อยู่ในหน้า AR Navigation และกด "Got it" เมื่อถึงจุดหมาย THEN ระบบ SHALL CONTINUE TO อัพเดท progress bar และเปลี่ยนไปยังจุดหมายถัดไป

3.3 WHEN ผู้ใช้อยู่ในหน้า Map Hub และกด "Start Navigation" THEN ระบบ SHALL CONTINUE TO เปลี่ยนไปยังหน้า AR Navigation และเริ่มการนำทาง

3.4 WHEN ผู้ใช้เก็บสินค้าครบทุกชิ้น THEN ระบบ SHALL CONTINUE TO แสดงหน้า Summary พร้อมสถิติการช้อปปิ้ง

3.5 WHEN ผู้ใช้อยู่ในหน้า AR Navigation และระบบกำลัง animate การเดิน THEN ระบบ SHALL CONTINUE TO ปิดการใช้งานปุ่ม "Got it" จนกว่าจะถึงจุดหมาย

3.6 WHEN ผู้ใช้อยู่ในหน้า Map Hub THEN ระบบ SHALL CONTINUE TO แสดง shelves, zones, และตำแหน่งผู้ใช้บน canvas

3.7 WHEN ผู้ใช้กดปุ่ม back จากหน้าใดๆ THEN ระบบ SHALL CONTINUE TO นำผู้ใช้กลับไปยังหน้าก่อนหน้าอย่างถูกต้อง
