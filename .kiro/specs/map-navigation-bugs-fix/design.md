# Map Navigation Bugs Fix Design

## Overview

แอปพลิเคชันแมพช้อปปิ้งมีบัค 3 จุดที่ส่งผลต่อประสบการณ์การใช้งาน:

1. **Path การเดินไม่แสดงในแมพ Map Hub**: เส้นทาง (fullVisualPath) ถูกสร้างขึ้นแล้วแต่ไม่ถูกวาดบน canvas
2. **ไม่มีแมพเล็กๆแสดงแบบเรียลไทม์ตอนเดิน**: ขาดการแสดงแมพเล็กๆที่มุมหนึ่งของหน้าจอในหน้า AR Navigation
3. **โปรโมชั่นไม่เด้งขึ้นมา**: modal โปรโมชั่นไม่แสดงเมื่อผู้ใช้เดินถึงจุดที่มีโปรโมชั่น

กลยุทธ์การแก้ไข: แก้ไขแต่ละบัคแยกกันโดยเพิ่มฟังก์ชันที่ขาดหายไปและแก้ไขตรรกะที่ผิดพลาด โดยรักษาฟังก์ชันการทำงานที่มีอยู่เดิมไว้ทั้งหมด

## Glossary

- **Bug_Condition_1 (C1)**: เงื่อนไขที่ทำให้เส้นทางไม่แสดงบน Map Hub - เมื่อ fullVisualPath มีข้อมูลแต่ไม่ถูกวาดใน drawMap()
- **Bug_Condition_2 (C2)**: เงื่อนไขที่ทำให้แมพเล็กไม่แสดง - เมื่ออยู่ในหน้า AR Navigation แต่ไม่มี mini-map element และ logic การวาด
- **Bug_Condition_3 (C3)**: เงื่อนไขที่ทำให้โปรโมชั่นไม่แสดง - เมื่อผู้ใช้ถึงจุดหมายที่มีโปรโมชั่นแต่ checkForPromos() ไม่ถูกเรียก
- **Property (P)**: พฤติกรรมที่ต้องการหลังแก้ไข - แสดงเส้นทาง, แสดงแมพเล็ก, และแสดงโปรโมชั่นอย่างถูกต้อง
- **Preservation**: ฟังก์ชันการทำงานที่มีอยู่เดิมต้องไม่เปลี่ยนแปลง
- **fullVisualPath**: array ของจุดพิกัด (x, y) ที่แสดงเส้นทางทั้งหมดจากจุดเริ่มต้นไปยังทุกจุดหมาย
- **drawMap()**: ฟังก์ชันใน main.js ที่วาดแมพบน canvas รวมถึง shelves, zones, และตำแหน่งผู้ใช้
- **gameLoop()**: animation loop ที่ทำงานในหน้า AR Navigation เพื่ออัพเดทตำแหน่งผู้ใช้และวาดแมพ
- **setupNextSegment()**: ฟังก์ชันที่ตั้งค่าการนำทางไปยังสินค้าชิ้นถัดไป
- **checkForPromos()**: ฟังก์ชันที่ตรวจสอบและแสดงโปรโมชั่นเมื่อผู้ใช้ถึงจุดหมาย

## Bug Details

### Bug Condition 1: Path ไม่แสดงในแมพ Map Hub


บัคเกิดขึ้นเมื่อผู้ใช้กด "Optimize Route" และเข้าสู่หน้า Map Hub ระบบสร้าง fullVisualPath ขึ้นมาแล้วผ่าน generateFullVisualPath() แต่เส้นทางไม่ปรากฏบน canvas เนื่องจาก drawMap() ไม่มีโค้ดสำหรับวาดเส้นทาง

**Formal Specification:**
```
FUNCTION isBugCondition1(state)
  INPUT: state of type AppState
  OUTPUT: boolean
  
  RETURN state.currentView == 'hub'
         AND state.fullVisualPath.length > 1
         AND NOT pathIsDrawnOnCanvas(state.canvas)
END FUNCTION
```

**Examples:**
- ผู้ใช้เลือกสินค้า 4 ชิ้น กด "Optimize Route" → เห็นแมพแต่ไม่เห็นเส้นทางสีน้ำเงิน (ผิดพลาด)
- ผู้ใช้เลือกสินค้า 2 ชิ้น กด "Optimize Route" → เห็นแมพแต่ไม่เห็นเส้นทางเชื่อมระหว่างจุด (ผิดพลาด)
- ผู้ใช้เลือกสินค้า 1 ชิ้น กด "Optimize Route" → ควรเห็นเส้นทางจากจุดเริ่มต้นไปยังสินค้า (ผิดพลาด)

### Bug Condition 2: ไม่มีแมพเล็กๆในหน้า AR Navigation

บัคเกิดขึ้นเมื่อผู้ใช้อยู่ในหน้า AR Navigation และกำลังเดินไปยังจุดหมาย ไม่มีแมพเล็กๆแสดงตำแหน่งปัจจุบันและเส้นทางแบบเรียลไทม์ เนื่องจากไม่มี HTML element สำหรับ mini-map และไม่มี logic การวาดแมพเล็ก

**Formal Specification:**
```
FUNCTION isBugCondition2(state)
  INPUT: state of type AppState
  OUTPUT: boolean
  
  RETURN state.currentView == 'navigation'
         AND state.isAnimating == true
         AND NOT miniMapElementExists()
         AND NOT miniMapIsRendered()
END FUNCTION
```

**Examples:**
- ผู้ใช้กด "Start Navigation" และกำลังเดินไปยังสินค้าชิ้นแรก → ไม่เห็นแมพเล็กๆที่มุมหน้าจอ (ผิดพลาด)
- ผู้ใช้กด "Got it" และกำลังเดินไปยังสินค้าชิ้นถัดไป → ไม่เห็นแมพเล็กๆอัพเดทตำแหน่ง (ผิดพลาด)
- ผู้ใช้อยู่ระหว่างการนำทางและต้องการดูภาพรวมตำแหน่ง → ไม่มีแมพเล็กให้ดู (ผิดพลาด)

### Bug Condition 3: โปรโมชั่นไม่เด้งขึ้นมา

บัคเกิดขึ้นเมื่อผู้ใช้เดินถึงจุดหมาย (zone) ที่มีโปรโมชั่น modal โปรโมชั่นควรจะเด้งขึ้นมาแต่ไม่ทำงาน เนื่องจาก checkForPromos() ไม่ถูกเรียกเมื่อผู้ใช้ถึงจุดหมาย

**Formal Specification:**
```
FUNCTION isBugCondition3(state)
  INPUT: state of type AppState
  OUTPUT: boolean
  
  RETURN state.currentView == 'navigation'
         AND userReachedDestination(state)
         AND promoExistsForZone(state.currentZone)
         AND NOT promoModalIsShown()
END FUNCTION
```

**Examples:**
- ผู้ใช้เดินถึง zone "Snacks" ที่มีโปรโมชั่น "Snack Time!" → modal ไม่เด้งขึ้นมา (ผิดพลาด)
- ผู้ใช้เดินถึง zone "Beverage" ที่มีโปรโมชั่น "Refreshment" → modal ไม่เด้งขึ้นมา (ผิดพลาด)
- ผู้ใช้เดินถึง zone "Bakery" ที่มีโปรโมชั่น "Morning Fresh" → modal ไม่เด้งขึ้นมา (ผิดพลาด)
- ผู้ใช้เดินถึง zone "Dairy" ที่ไม่มีโปรโมชั่น → ไม่ควรมี modal (ถูกต้อง)

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**
- การคำนวณเส้นทางด้วย TSP algorithm ใน sortProductsTSP() ต้องทำงานเหมือนเดิม
- การอัพเดท progress bar เมื่อกด "Got it" ต้องทำงานเหมือนเดิม
- การเปลี่ยนหน้าจอระหว่าง selection, hub, navigation, summary ต้องทำงานเหมือนเดิม
- การแสดง shelves, zones, และตำแหน่งผู้ใช้บน canvas ต้องทำงานเหมือนเดิม
- การ animate การเดินของผู้ใช้ใน updateUserPosition() ต้องทำงานเหมือนเดิม
- การปิดการใช้งานปุ่ม "Got it" ระหว่างเดินต้องทำงานเหมือนเดิม
- การแสดงหน้า Summary เมื่อเก็บสินค้าครบต้องทำงานเหมือนเดิม

**Scope:**
การแก้ไขบัคทั้ง 3 จุดต้องเป็นการเพิ่มฟังก์ชันใหม่หรือแก้ไขตรรกะที่ผิดพลาดเท่านั้น ไม่ควรกระทบต่อ:
- การเลือกสินค้าและการจัดการตะกร้า
- การคำนวณเส้นทางและการเรียงลำดับสินค้า
- การ animate การเดินและการอัพเดทตำแหน่ง
- การแสดงผล UI อื่นๆที่ไม่เกี่ยวข้องกับบัคทั้ง 3 จุด

## Hypothesized Root Cause

### Bug 1: Path ไม่แสดงในแมพ Map Hub

**Root Cause Analysis:**

1. **Missing Draw Logic**: ฟังก์ชัน drawMap() มีโค้ดสำหรับวาด grid, shelves, zones, และ user position แต่ไม่มีโค้ดสำหรับวาดเส้นทาง (path) จาก fullVisualPath
   - ตรวจสอบโค้ดใน drawMap() พบว่ามีการวาด shelves, zones, user แต่ไม่มีส่วนที่วาด path
   - fullVisualPath ถูกสร้างขึ้นแล้วใน generateFullVisualPath() แต่ไม่ถูกใช้งาน

2. **Incorrect Context**: อาจมีปัญหาเกี่ยวกับ canvas context หรือ timing ของการวาด
   - แต่จากโค้ดดูเหมือนว่า context ถูกต้อง เพราะส่วนอื่นๆวาดได้ปกติ

**Most Likely Cause**: ขาด logic การวาดเส้นทางใน drawMap() - ต้องเพิ่มโค้ดวาด path ด้วย ctx.stroke()

### Bug 2: ไม่มีแมพเล็กๆในหน้า AR Navigation

**Root Cause Analysis:**

1. **Missing HTML Element**: ไม่มี canvas หรือ div element สำหรับแสดงแมพเล็กๆใน navigation-view
   - ตรวจสอบ index.html พบว่าใน #navigation-view ไม่มี element สำหรับ mini-map

2. **Missing Render Logic**: ไม่มีฟังก์ชันสำหรับวาดแมพเล็กๆแบบเรียลไทม์
   - gameLoop() มีการเรียก drawMap() แต่ drawMap() วาดบน canvas หลักเท่านั้น
   - ไม่มี logic สำหรับวาดแมพเล็กๆที่แยกออกมา

3. **Missing CSS Styling**: ไม่มี CSS สำหรับจัดตำแหน่งและ style แมพเล็ก

**Most Likely Cause**: ขาดทั้ง HTML element, render logic, และ CSS - ต้องเพิ่มทั้ง 3 ส่วน

### Bug 3: โปรโมชั่นไม่เด้งขึ้นมา

**Root Cause Analysis:**

1. **Function Not Called**: ฟังก์ชัน checkForPromos() มีอยู่แล้วแต่ไม่ถูกเรียกเมื่อผู้ใช้ถึงจุดหมาย
   - ตรวจสอบโค้ดพบว่า checkForPromos() ไม่ถูกเรียกใน updateUserPosition() หรือ setupNextSegment()

2. **Incorrect Logic in checkForPromos()**: ฟังก์ชัน checkForPromos() อาจมี logic ผิดพลาด
   - ตรวจสอบโค้ดพบว่า checkForPromos() ใช้ currentTargetIndex - 1 ซึ่งอาจไม่ตรงกับ pickedCount

3. **Timing Issue**: โปรโมชั่นอาจถูกเรียกในเวลาที่ไม่เหมาะสม

**Most Likely Cause**: checkForPromos() ไม่ถูกเรียกเมื่อผู้ใช้ถึงจุดหมาย และ logic ภายในใช้ตัวแปรที่ไม่ถูกต้อง (currentTargetIndex แทน pickedCount)


## Correctness Properties

Property 1: Bug Condition 1 - Path แสดงในแมพ Map Hub

_For any_ state where currentView is 'hub' and fullVisualPath has more than 1 point, the fixed drawMap function SHALL draw the path on canvas using ctx.stroke() with blue color (#3b82f6), connecting all points in fullVisualPath sequentially.

**Validates: Requirements 2.1**

Property 2: Bug Condition 2 - แมพเล็กแสดงในหน้า AR Navigation

_For any_ state where currentView is 'navigation' and isAnimating is true, the fixed system SHALL display a mini-map element at the corner of the screen showing the user's current position and the path in real-time, updated in the gameLoop.

**Validates: Requirements 2.2**

Property 3: Bug Condition 3 - โปรโมชั่นเด้งขึ้นมาเมื่อถึงจุดหมาย

_For any_ state where currentView is 'navigation' and the user reaches a destination zone that has a promotion, the fixed system SHALL call checkForPromos() and display the promotion modal with the correct title and description.

**Validates: Requirements 2.3**

Property 4: Preservation - การคำนวณเส้นทางไม่เปลี่ยนแปลง

_For any_ input that involves route calculation, the fixed code SHALL produce exactly the same route as the original code, preserving the TSP algorithm behavior in sortProductsTSP() and generateFullVisualPath().

**Validates: Requirements 3.1**

Property 5: Preservation - การอัพเดท UI และ navigation ไม่เปลี่ยนแปลง

_For any_ user interaction that does NOT involve viewing the path, mini-map, or promotions, the fixed code SHALL produce exactly the same behavior as the original code, preserving progress bar updates, view switching, and animation logic.

**Validates: Requirements 3.2, 3.3, 3.4, 3.5, 3.6, 3.7**

## Fix Implementation

### Changes Required

สมมติว่า root cause analysis ของเราถูกต้อง:

**File**: `main.js`

**Bug 1 Fix: เพิ่มการวาด path ใน drawMap()**

**Specific Changes**:
1. **เพิ่ม Path Drawing Logic**: ใน drawMap() หลังจากวาด zones แล้ว เพิ่มโค้ดวาดเส้นทาง
   - ตรวจสอบว่า fullVisualPath.length > 1
   - ใช้ ctx.strokeStyle = '#3b82f6' (สีน้ำเงิน)
   - ใช้ ctx.lineWidth ที่เหมาะสม (ประมาณ 3-4 pixels)
   - ใช้ ctx.lineCap = 'round' และ ctx.lineJoin = 'round' เพื่อให้เส้นดูนุ่มนวล
   - วาดเส้นเชื่อมจุดทั้งหมดใน fullVisualPath ด้วย ctx.moveTo() และ ctx.lineTo()
   - เรียก ctx.stroke() เพื่อวาดเส้น

**Bug 2 Fix: เพิ่มแมพเล็กในหน้า AR Navigation**

**File**: `index.html`

**Specific Changes**:
1. **เพิ่ม Mini-Map Element**: ใน #navigation-view เพิ่ม canvas element สำหรับแมพเล็ก
   - สร้าง div container ชื่อ "ar-mini-map-container"
   - เพิ่ม canvas ชื่อ "mini-map-canvas" ภายใน container
   - ใช้ position: absolute และวางที่มุมบนขวา (top: 180px, right: 20px)

**File**: `style.css`

**Specific Changes**:
2. **เพิ่ม CSS สำหรับ Mini-Map**: เพิ่ม styles สำหรับ mini-map
   - .ar-mini-map-container: position absolute, width 120px, height 120px, border-radius 12px, background rgba(255,255,255,0.95), box-shadow
   - #mini-map-canvas: width 100%, height 100%, border-radius 12px

**File**: `main.js`

**Specific Changes**:
3. **เพิ่ม Mini-Map Rendering Logic**: สร้างฟังก์ชัน drawMiniMap()
   - รับ canvas context ของ mini-map
   - วาดแมพแบบย่อส่วนโดยใช้ scale factor
   - วาด shelves, zones, path, และ user position แบบย่อ
   - เรียก drawMiniMap() ใน gameLoop() เมื่อ currentView === 'navigation'

4. **Initialize Mini-Map Canvas**: ใน init() หรือ switchView('navigation')
   - ดึง mini-map canvas element
   - ตั้งค่า width และ height
   - เก็บ context ไว้ใช้งาน

**Bug 3 Fix: เรียก checkForPromos() เมื่อถึงจุดหมาย**

**File**: `main.js`

**Specific Changes**:
1. **แก้ไข checkForPromos() Logic**: แก้ไขฟังก์ชัน checkForPromos() ให้ใช้ pickedCount แทน currentTargetIndex
   - เปลี่ยนจาก selectedProducts[currentTargetIndex - 1] เป็น selectedProducts[pickedCount - 1]
   - ตรวจสอบว่า pickedCount > 0 ก่อนเข้าถึง array

2. **เรียก checkForPromos() ใน updateUserPosition()**: เมื่อผู้ใช้ถึงจุดหมายสุดท้าย (currentWaypointIndex >= currentWaypoints.length)
   - เพิ่มการเรียก checkForPromos() หลังจาก isAnimating = false
   - ตรวจสอบว่าอยู่ใน navigation view ก่อนเรียก

3. **Alternative: เรียก checkForPromos() ใน handlePickUp()**: เรียกก่อนที่จะ setupNextSegment()
   - อาจเหมาะสมกว่าเพราะเป็นจุดที่ผู้ใช้ยืนยันว่าถึงจุดหมายแล้ว
   - แต่ต้องระวังไม่ให้เรียกซ้ำ

## Testing Strategy

### Validation Approach

กลยุทธ์การทดสอบแบ่งเป็น 2 ระยะ: ระยะแรกทดสอบบนโค้ดที่ยังไม่แก้ไขเพื่อยืนยันว่าบัคเกิดขึ้นจริง ระยะที่สองทดสอบบนโค้ดที่แก้ไขแล้วเพื่อยืนยันว่าบัคหายไปและฟังก์ชันเดิมยังทำงานปกติ

### Exploratory Bug Condition Checking

**Goal**: ยืนยันว่าบัคทั้ง 3 จุดเกิดขึ้นจริงบนโค้ดที่ยังไม่แก้ไข และยืนยัน root cause analysis

**Test Plan**: เขียน automated tests และ manual tests เพื่อจำลองสถานการณ์ที่บัคเกิดขึ้น รันบนโค้ดที่ยังไม่แก้ไขเพื่อสังเกตความผิดพลาด

**Test Cases**:

1. **Bug 1 - Path Not Drawn Test**: 
   - Setup: เลือกสินค้า 3 ชิ้น กด "Optimize Route"
   - Action: ตรวจสอบ canvas ใน Map Hub view
   - Expected on unfixed code: fullVisualPath.length > 1 แต่ไม่มีเส้นสีน้ำเงินบน canvas (จะ fail)
   - Verification: ใช้ canvas.toDataURL() เปรียบเทียบกับ canvas ที่ไม่มี path

2. **Bug 2 - Mini-Map Not Shown Test**:
   - Setup: เลือกสินค้า 2 ชิ้น กด "Optimize Route" แล้วกด "Start Navigation"
   - Action: ตรวจสอบ DOM ใน AR Navigation view
   - Expected on unfixed code: ไม่มี element ชื่อ "mini-map-canvas" (จะ fail)
   - Verification: document.getElementById('mini-map-canvas') === null

3. **Bug 3 - Promo Not Shown Test**:
   - Setup: เลือกสินค้าที่อยู่ใน zone "Snacks" (มีโปรโมชั่น)
   - Action: จำลองการเดินถึงจุดหมายและกด "Got it"
   - Expected on unfixed code: promo modal ไม่แสดง (จะ fail)
   - Verification: promoModal.classList.contains('hidden') === true

4. **Root Cause Verification Test**:
   - ตรวจสอบว่า drawMap() ไม่มีโค้ดวาด path
   - ตรวจสอบว่า index.html ไม่มี mini-map element
   - ตรวจสอบว่า checkForPromos() ไม่ถูกเรียกใน updateUserPosition() หรือ handlePickUp()

**Expected Counterexamples**:
- Path ไม่ปรากฏบน canvas แม้ว่า fullVisualPath มีข้อมูล
- Mini-map element ไม่มีใน DOM
- Promo modal ไม่แสดงเมื่อถึง zone ที่มีโปรโมชั่น
- Possible causes: ขาด drawing logic, ขาด HTML element, ขาดการเรียกฟังก์ชัน

### Fix Checking

**Goal**: ยืนยันว่าสำหรับทุก input ที่ bug condition เป็นจริง โค้ดที่แก้ไขแล้วจะแสดงพฤติกรรมที่ถูกต้อง

**Pseudocode:**
```
FOR ALL state WHERE isBugCondition1(state) DO
  result := drawMap_fixed(state)
  ASSERT pathIsDrawnOnCanvas(result.canvas)
END FOR

FOR ALL state WHERE isBugCondition2(state) DO
  result := gameLoop_fixed(state)
  ASSERT miniMapIsRendered(result)
END FOR

FOR ALL state WHERE isBugCondition3(state) DO
  result := updateUserPosition_fixed(state)
  ASSERT promoModalIsShown(result)
END FOR
```

### Preservation Checking

**Goal**: ยืนยันว่าสำหรับทุก input ที่ bug condition ไม่เป็นจริง โค้ดที่แก้ไขแล้วจะให้ผลลัพธ์เหมือนกับโค้ดเดิม

**Pseudocode:**
```
FOR ALL state WHERE NOT (isBugCondition1(state) OR isBugCondition2(state) OR isBugCondition3(state)) DO
  ASSERT behavior_original(state) = behavior_fixed(state)
END FOR
```

**Testing Approach**: Property-based testing แนะนำสำหรับ preservation checking เพราะ:
- สร้าง test cases อัตโนมัติครอบคลุมหลาย scenarios
- จับ edge cases ที่ manual tests อาจพลาด
- ให้ความมั่นใจว่าพฤติกรรมไม่เปลี่ยนแปลงสำหรับ input ที่ไม่เกี่ยวข้องกับบัค

**Test Plan**: สังเกตพฤติกรรมบนโค้ดที่ยังไม่แก้ไขก่อน แล้วเขียน property-based tests เพื่อยืนยันว่าพฤติกรรมนั้นยังคงอยู่หลังแก้ไข

**Test Cases**:

1. **Route Calculation Preservation**: 
   - สังเกตว่า sortProductsTSP() คำนวณเส้นทางอย่างไรบนโค้ดเดิม
   - เขียน test ยืนยันว่าเส้นทางเหมือนเดิมหลังแก้ไข
   - ทดสอบกับสินค้าหลายชุด (1-10 ชิ้น)

2. **Progress Bar Preservation**:
   - สังเกตว่า progress bar อัพเดทอย่างไรเมื่อกด "Got it"
   - เขียน test ยืนยันว่า progress bar ยังอัพเดทถูกต้องหลังแก้ไข

3. **View Switching Preservation**:
   - สังเกตว่าการเปลี่ยนหน้าจอทำงานอย่างไร
   - เขียน test ยืนยันว่าการเปลี่ยนหน้ายังทำงานเหมือนเดิม

4. **Animation Preservation**:
   - สังเกตว่า updateUserPosition() animate การเดินอย่างไร
   - เขียน test ยืนยันว่า animation ยังทำงานเหมือนเดิม

5. **Button State Preservation**:
   - สังเกตว่าปุ่ม "Got it" ถูกปิดการใช้งานเมื่อไหร่
   - เขียน test ยืนยันว่า button state ยังถูกต้องหลังแก้ไข

### Unit Tests

- ทดสอบ drawMap() ว่าวาด path ถูกต้องเมื่อ fullVisualPath มีข้อมูล
- ทดสอบ drawMiniMap() ว่าวาดแมพเล็กถูกต้องในทุก state
- ทดสอบ checkForPromos() ว่าแสดง modal ถูกต้องเมื่อมีโปรโมชั่น
- ทดสอบ edge cases: fullVisualPath ว่าง, ไม่มีโปรโมชั่น, zone ไม่ตรงกัน
- ทดสอบว่า path ไม่วาดเมื่อ fullVisualPath.length <= 1
- ทดสอบว่า mini-map ไม่แสดงเมื่อไม่ได้อยู่ใน navigation view

### Property-Based Tests

- สุ่มจำนวนสินค้า (1-25 ชิ้น) และยืนยันว่า path แสดงถูกต้องใน Map Hub
- สุ่ม game states และยืนยันว่า mini-map อัพเดทตำแหน่งถูกต้อง
- สุ่ม zones และยืนยันว่าโปรโมชั่นแสดงเฉพาะ zones ที่มีโปรโมชั่น
- สุ่ม user interactions และยืนยันว่าพฤติกรรมที่ไม่เกี่ยวข้องกับบัคยังทำงานเหมือนเดิม
- ทดสอบว่าเส้นทางที่คำนวณได้เหมือนเดิมสำหรับ input เดียวกัน

### Integration Tests

- ทดสอบ flow ทั้งหมด: เลือกสินค้า → Map Hub (เห็น path) → Start Navigation (เห็น mini-map) → เดินถึง zone ที่มีโปรโมชั่น (เห็น modal) → เก็บสินค้าครบ → Summary
- ทดสอบการเปลี่ยนหน้าจอหลายรอบและยืนยันว่า path, mini-map, promo ทำงานถูกต้องทุกครั้ง
- ทดสอบกับสินค้าหลายชุดที่มีและไม่มีโปรโมชั่น
- ทดสอบว่า visual feedback (path, mini-map) แสดงถูกต้องตลอด flow
- ทดสอบว่าการกดปุ่ม back ไม่ทำให้ path หรือ mini-map แสดงผิดพลาด
