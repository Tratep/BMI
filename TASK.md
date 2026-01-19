# Task Breakdown: BMI Web Application

เอกสารนี้รวบรวมรายการสิ่งที่ต้องทำ (To-Do List) สำหรับการพัฒนา Web Application BMI ตามข้อกำหนดใน SRS.md

## Phase 1: Project Setup & Infrastructure
- [x] **1.1 Initialize Project**
    - [x] Create Next.js project (App Router, TypeScript).
    - [x] Configure Tailwind CSS.
    - [x] Setup folder structure (components, lib, app, etc.).
- [x] **1.2 Database Setup**
    - [x] Install Prisma ORM (or Drizzle) & SQLite driver.
    - [x] Initialize Prisma/Drizzle config.
    - [x] Configure database connection string (local SQLite file).
- [x] **1.3 Authentication Setup**
    - [x] Install NextAuth.js (Auth.js) v5.
    - [x] Configure Session Provider & Auth Secret.
    - [x] Setup middleware for route protection (redirect to login if not authenticated).

## Phase 2: User Management (Authentication)
- [x] **2.1 Database Schema (User)**
    - [x] Define `User` model in schema (id, email, password, name, createdAt).
    - [x] Run migration to create User table.
- [x] **2.2 Registration**
    - [x] Create Sign-up UI (Email, Password, Name).
    - [x] Create API Action for registration (hash password with bcrypt/argon2).
    - [x] Handle validation & error states.
- [x] **2.3 Login/Logout**
    - [x] Create Sign-in UI.
    - [x] Configure Credentials Provider in NextAuth.
    - [x] Implement Logout functionality.

## Phase 3: Core Feature (BMI Calculation)
- [x] **3.1 Database Schema (BMI Records)**
    - [x] Define `BmiRecord` model (id, userId, weight, height, bmi, category, createdAt).
    - [x] Setup relationship `User -> BmiRecords`.
    - [x] Run migration.
- [x] **3.2 BMI Calculator Component**
    - [x] Create input form (Weight, Height).
    - [x] Implement calculation logic (Client-side for instant feedback).
    - [x] Implement BMI interpretation logic (Underweight, Normal, Overweight, Obese).
- [x] **3.3 Save BMI Data**
    - [x] Create Server Action/API to save BMI record to DB.
    - [x] Link Calculator form to Save Action.

## Phase 4: Dashboard & MIS Reports
- [x] **4.1 Dashboard Overview**
    - [x] Design main Dashboard layout.
    - [x] Display latest BMI status & summary card.
- [x] **4.2 History List**
    - [x] Create table/list view of all past records.
    - [x] Implement pagination (if needed).
- [x] **4.3 Report Logic (Aggregation)**
    - [x] Implement query for **Daily** data (raw list for the day).
    - [x] Implement query for **Weekly** averages/trends.
    - [x] Implement query for **Monthly** averages/trends.
    - [x] Implement query for **Yearly** averages/trends.
- [x] **4.4 Data Visualization (Charts)**
    - [x] Install charting library (e.g., Recharts, Chart.js).
    - [x] Create Line Chart for Weight/BMI trend over time.
    - [x] Integrate charts into Dashboard.
## Phase 5: UI/UX & Final Polish
- [x] **5.1 Responsive Design**
    - [x] Ensure mobile-friendly layout for all pages.
    - [x] Add Navigation Bar.
- [x] **5.2 Error Handling & Loading States**
    - [x] Add loading spinners/skeletons (loading.tsx).
    - [x] Add error boundary pages (error.tsx).
- [x] **5.3 Testing**
    - [x] Manual testing of User Flow.(Register -> Calculate -> View Report).
