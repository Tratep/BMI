# Software Requirements Specification (SRS) - BMI Web Application

## 1. บทนำ (Introduction)

### 1.1 วัตถุประสงค์ (Purpose)
เอกสารนี้จัดทำขึ้นเพื่อระบุความต้องการของระบบ (Software Requirements) สำหรับการพัฒนา Web Application คำนวณและติดตามค่าดัชนีมวลกาย (BMI) โดยรองรับผู้ใช้งานหลายคนและมีระบบรายงานผลย้อนหลัง

### 1.2 ขอบเขตของระบบ (Scope)
ระบบนี้เป็น Web Application ที่ช่วยให้ผู้ใช้งานสามารถบันทึกข้อมูลน้ำหนักและส่วนสูง เพื่อคำนวณหาค่า BMI และติดตามแนวโน้มสุขภาพของตนเองผ่านรายงานแบบต่างๆ รวมถึงมีระบบจัดการผู้ใช้งาน (User Management) เพื่อรองรับการใช้งานพร้อมกันหลายคน

## 2. ภาพรวมของระบบ (Overall Description)

### 2.1 คุณลักษณะของผู้ใช้งาน (User Characteristics)
- **General User**: ผู้ใช้งานทั่วไปที่ต้องการบันทึกและติดตามค่า BMI ของตนเอง

### 2.2 สภาพแวดล้อมการทำงาน (Operating Environment)
- **Frontend Framework**: Next.js (Latest Version)
- **Backend/API**: Next.js API Routes / Server Actions
- **Database**: SQLite
- **Deployment**: รองรับการติดตั้งบน Server ที่สามารถรัน Node.js หรือ Docker Container

## 3. ความต้องการของระบบ (Functional Requirements)

### 3.1 ระบบจัดการผู้ใช้งาน (User Management)
- **FR-01 Registration**: ผู้ใช้งานสามารถสมัครสมาชิกได้โดยใช้อีเมลและรหัสผ่าน
- **FR-02 Login/Logout**: ผู้ใช้งานสามารถเข้าสู่ระบบและออกจากระบบได้อย่างปลอดภัย
- **FR-03 Profile Management**: ผู้ใช้งานสามารถแก้ไขข้อมูลส่วนตัว เช่น ชื่อ, วันเกิด, เพศ (เพื่อใช้ในการวิเคราะห์ร่วมกับ BMI)

### 3.2 การคำนวณและบันทึกค่า BMI (BMI Calculation & Tracking)
- **FR-04 BMI Calculation**: ระบบสามารถคำนวณค่า BMI จากน้ำหนัก (kg) และส่วนสูง (cm) ที่ผู้ใช้งานกรอก
- **FR-05 Record History**: ระบบต้องบันทึกประวัติค่า BMI, น้ำหนัก, ส่วนสูง และวันที่บันทึก ลงในฐานข้อมูล
- **FR-06 BMI Interpretation**: ระบบต้องแปลผลค่า BMI (เช่น ผอม, ปกติ, ท้วม, อ้วน) ตามมาตรฐานสากล

### 3.3 ระบบรายงานและ MIS (MIS Reports & Dashboard)
- **FR-07 Dashboard**: หน้าสรุปผลข้อมูลล่าสุดและกราฟแสดงแนวโน้มน้ำหนัก/BMI
- **FR-08 Daily Report**: รายงานประวัติการบันทึกข้อมูลรายวัน
- **FR-09 Weekly Report**: สรุปค่าเฉลี่ยและการเปลี่ยนแปลงในรายสัปดาห์
- **FR-10 Monthly Report**: สรุปแนวโน้มสุขภาพรายเดือน
- **FR-11 Yearly Report**: ภาพรวมสุขภาพตลอดปี

## 4. ความต้องการที่ไม่ใช่ฟังก์ชัน (Non-Functional Requirements)

### 4.1 ประสิทธิภาพ (Performance)
- การประมวลผลคำนวณ BMI ต้องเกิดขึ้นทันที (Real-time)
- การดึงข้อมูลรายงานต้องใช้เวลาไม่เกิน 2 วินาทีในปริมาณข้อมูลปกติ

### 4.2 ความปลอดภัย (Security)
- รหัสผ่านต้องถูกเข้ารหัส (Encryption/Hashing) ก่อนบันทึกลงฐานข้อมูล
- ข้อมูลของผู้ใช้งานแต่ละคนต้องถูกแยกกันอย่างชัดเจน (Data Isolation) ผู้ใช้งานคนหนึ่งไม่สามารถเห็นข้อมูลของคนอื่นได้

### 4.3 ความน่าเชื่อถือ (Reliability)
- ระบบต้องมีการสำรองข้อมูล (Database Backup) ของ SQLite ได้ง่าย (เนื่องจากเป็นไฟล์เดียว)

## 5. สถาปัตยกรรมและเทคโนโลยี (System Architecture & Technology Stack)

### 5.1 Technology Stack
- **Framework**: Next.js (App Router preferred)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite
- **ORM**: Prisma หรือ Drizzle ORM (แนะนำสำหรับการจัดการ Schema)
- **Authentication**: NextAuth.js (Auth.js) หรือ Iron Session

### 5.2 Database Design (Draft)
- **Users Table**: id, email, password_hash, name, created_at
- **BMIRecords Table**: id, user_id, weight, height, bmi_value, recorded_at

## 6. แผนการพัฒนา (Development Roadmap)
1. **Phase 1**: Setup Project, Database Schema, Authentication
2. **Phase 2**: Core Feature (BMI Calculator, CRUD Records)
3. **Phase 3**: Dashboard & Visualization (Charts)
4. **Phase 4**: MIS Reports Implementation
5. **Phase 5**: Testing & Deployment
