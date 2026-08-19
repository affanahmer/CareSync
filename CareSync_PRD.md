# Product Requirements Document (PRD)
# CareSync — Web-Based Hospital Management System (HMS)

**Version:** 1.0
**Prepared for:** Affan Ahmer
**Stack:** MERN (MongoDB, Express.js, React.js, Node.js)

---

## 1. Executive Summary

CareSync is a centralized, web-based Hospital Management System designed to digitize hospital operations end-to-end — from patient registration and doctor appointments to pharmacy, lab, billing, and administrative reporting. The platform aims to replace fragmented manual/paper-based workflows with a single, role-based, real-time system usable by every department and every type of user (technical or non-technical).

---

## 2. Vision & Goals

**Vision:** A single source of truth for hospital operations that improves patient care, reduces administrative overhead, and gives every department real-time visibility into what matters to them.

**Primary Goals:**
- Centralize patient, doctor, and staff data across departments
- Automate appointment scheduling, notifications, and reminders
- Provide actionable reports/analytics for decision-making
- Ensure the UI is simple enough for non-technical staff (receptionists, nurses, ward boys) yet powerful enough for admins and doctors
- Scale to support multiple departments without becoming cluttered or slow

---

## 3. Target Users / Personas

| Role | Description | Key Needs |
|---|---|---|
| **Super Admin** | Hospital owner/IT admin | Full control, analytics, user management |
| **Doctor** | Consults patients, manages schedule | Easy appointment view, patient history, prescriptions |
| **Patient** | Books appointments, views records | Simple booking, reminders, reports access |
| **Receptionist / Front Desk** | Registers patients, manages walk-ins | Fast search, quick appointment creation |
| **Nurse / Ward Staff** | Manages IPD patients, vitals | Simple task-based UI, minimal clicks |
| **Pharmacist** | Manages medicine inventory & dispensing | Stock alerts, prescription lookup |
| **Lab Technician** | Manages diagnostic tests | Test queue, report upload |
| **Billing/Accounts Staff** | Manages invoices, payments | Clear billing breakdown, printable invoices |
| **HR/Admin Staff** | Manages hospital employees | Attendance, payroll, shift management |

---

## 4. Department & Module Coverage

### 4.1 Core Modules

**A. Authentication & Role Management**
- Multi-role login (JWT-based)
- Role-based dashboards & permissions
- Password reset via email OTP

**B. Patient Management (OPD/IPD)**
- Patient registration (new/returning)
- Unique Patient ID / Medical Record Number (MRN)
- Medical history, allergies, past prescriptions
- Admission/discharge tracking (IPD)
- Bed/ward allocation and availability

**C. Doctor & Appointment Management**
- Doctor profiles (specialization, availability, fees)
- Appointment booking (patient-initiated or reception-assisted)
- Calendar/slot-based scheduling with conflict prevention
- Reschedule/cancel with automatic notification
- Doctor's daily/weekly appointment queue view
- Video/tele-consultation option (optional future scope)

**D. Notifications & Alerts**
- Email notifications (Nodemailer): booking confirmation, reminders, cancellations
- Real-time in-app alerts (Socket.io): new appointment, emergency case, lab result ready
- SMS integration (optional, via Twilio) for patients without email access
- Scheduled reminders (node-cron): 24-hr and 1-hr pre-appointment reminders

**E. Pharmacy Management**
- Medicine inventory (stock in/out, expiry tracking)
- Low-stock auto-alerts to pharmacist/admin
- Prescription-to-dispense linking
- Supplier/vendor records

**F. Laboratory & Diagnostics**
- Test request from doctor → lab queue
- Report upload (PDF/image) linked to patient profile
- Status tracking: Pending / In Progress / Completed
- Auto-notify doctor & patient when report is ready

**G. Billing & Payments**
- Consultation, test, and pharmacy billing consolidated per patient
- Invoice generation (PDF)
- Payment status tracking (paid/pending/insurance)
- Insurance claim support (optional future scope)

**H. Emergency/ER Module**
- Quick-entry emergency patient registration (minimal fields)
- Priority-tagging (triage level)
- Real-time bed/ICU availability

**I. Blood Bank Management**
- Blood group inventory tracking
- Donor records
- Request/issue tracking

**J. Ambulance Management**
- Ambulance availability status
- Dispatch tracking with driver/location info

**K. HR & Staff Management**
- Employee records (doctors, nurses, admin staff)
- Attendance & shift scheduling
- Payroll summary (optional integration)

**L. Housekeeping/Inventory (General Assets)**
- Non-medical inventory (equipment, supplies)
- Maintenance request tracking

**M. Reports & Analytics Dashboard**
- Department-wise reports: appointments, revenue, patient inflow, bed occupancy
- Doctor performance (patients seen, ratings)
- Exportable reports (PDF via PDFKit, Excel via ExcelJS)
- Visual charts (Chart.js/Recharts): trends, comparisons, KPIs

**N. Admin Control Panel**
- Manage all users/roles across departments
- System-wide settings & configurations
- Audit logs (who did what, when)

---

## 5. Functional Requirements Summary

| Module | Must-Have (MVP) | Nice-to-Have (Later Phase) |
|---|---|---|
| Auth & Roles | Login, JWT, role-based routing | 2FA, SSO |
| Appointments | Book/reschedule/cancel, calendar view | Video consultation |
| Notifications | Email + in-app alerts | SMS integration |
| Patient Mgmt | Registration, history, MRN | AI-based diagnosis suggestions |
| Pharmacy | Stock tracking, dispensing | Auto-reorder from suppliers |
| Lab | Test requests, report upload | AI report analysis |
| Billing | Invoice generation, payment status | Online payment gateway |
| Reports | PDF/Excel export, dashboards | Predictive analytics |
| Emergency | Quick registration, triage | GPS ambulance tracking |

---

## 6. UI/UX Principles (Usability Across All User Types)

Since users range from tech-savvy admins to non-technical ward staff, the frontend must prioritize **clarity over complexity**:

1. **Role-based simplified dashboards** — each role sees only what's relevant to them (no clutter from unrelated departments)
2. **Consistent navigation pattern** — sidebar with icons + labels, same structure across all modules
3. **Minimal-click workflows** — critical actions (e.g., booking, dispensing) achievable in ≤3 clicks
4. **Large, clear action buttons** — especially for reception/nurse-facing screens used quickly under pressure
5. **Search-first design** — global patient/doctor search bar accessible from every screen
6. **Color-coded status indicators** — e.g., red for pending/urgent, green for completed, yellow for in-progress
7. **Responsive design** — usable on desktop (admin/reception desks) and tablet (ward rounds, bedside use)
8. **Accessibility** — readable font sizes, high-contrast mode, multilingual support (English/Urdu) for wider staff usability
9. **Progressive disclosure** — advanced options (bulk actions, detailed filters) hidden by default, revealed on demand
10. **Consistent feedback** — toast notifications for every action (success/error), loading states for async actions

---

## 7. Non-Functional Requirements

- **Performance:** Dashboard loads under 2s; API responses under 500ms for standard queries
- **Security:** JWT auth, bcrypt password hashing, role-based access control (RBAC), input sanitization, HTTPS
- **Scalability:** Modular backend (separate route/controller per department) to allow independent scaling
- **Availability:** Target 99% uptime for production deployment
- **Data Privacy:** Patient data access logged and restricted by role (HIPAA-inspired best practices, even if not legally required locally)
- **Backup:** Scheduled MongoDB backups (daily)

---

## 8. Suggested Tech Stack (MERN)

**Frontend:** React.js, React Router, Redux/Context API, Tailwind CSS or Material UI, Axios, Chart.js/Recharts

**Backend:** Node.js, Express.js, JWT, bcrypt.js, Multer

**Database:** MongoDB + Mongoose

**Notifications:** Nodemailer (email), Socket.io (real-time), node-cron (scheduled reminders)

**Reports:** PDFKit/jsPDF, ExcelJS

**Storage:** Cloudinary or Firebase Storage (documents, images, reports)

**Testing/Tools:** Postman, Git/GitHub

---

## 9. High-Level Database Entities (Draft)

- **Users** (role, email, password, department)
- **Patients** (MRN, demographics, history, allergies)
- **Doctors** (specialization, availability, fee)
- **Appointments** (patient, doctor, date/time, status)
- **Prescriptions** (patient, doctor, medicines, date)
- **PharmacyInventory** (medicine, stock, expiry, supplier)
- **LabTests** (patient, doctor, test type, status, report file)
- **Bills** (patient, items, amount, status)
- **Beds/Wards** (ward type, bed number, status, patient assigned)
- **BloodBank** (blood group, units available, donor info)
- **Ambulances** (status, driver, location)
- **Staff/HR** (employee info, attendance, shift)
- **Notifications** (recipient, type, message, read/unread)
- **AuditLogs** (user, action, timestamp)

---

## 10. Suggested Development Phases

**Phase 1 (MVP):** Auth, Patient Management, Doctor & Appointment Management, Notifications (Email + in-app), Basic Reports
**Phase 2:** Pharmacy, Lab, Billing modules
**Phase 3:** Emergency, Blood Bank, Ambulance, HR
**Phase 4:** Advanced analytics, multilingual support, mobile responsiveness polish, optional AI features

---

## 11. Success Metrics

- Reduction in average appointment booking time
- % reduction in missed appointments (via reminders)
- Report generation time (manual vs. system)
- User satisfaction across roles (usability survey post-deployment)
- System uptime and response time benchmarks

---

## 12. Additional Department Coverage (Extended Scope)

**O. Radiology & Imaging**
- Scan request from doctor (X-ray, MRI, CT, Ultrasound)
- Image upload/DICOM-lite file linking to patient profile
- Radiologist report entry, status tracking (Requested → In Progress → Reported)
- Auto-notify referring doctor when report ready

**P. Operation Theatre (OT) / Surgery Management**
- OT scheduling & availability calendar
- Surgeon, anesthetist, and support staff assignment
- Pre-op checklist and post-op notes
- Equipment/OT room booking conflict prevention

**Q. Insurance & TPA (Third-Party Administrator) Management**
- Patient insurance policy linking
- Claim submission & status tracking
- Approved vs. out-of-pocket billing split

**R. Telemedicine / Tele-consultation**
- Video consultation scheduling (WebRTC or third-party SDK)
- Digital prescription issuance post-call
- Consultation recording consent & storage (optional)

**S. Patient Self-Service Portal**
- Personal health record (PHR) access
- Download prescriptions, lab reports, invoices
- Appointment history and upcoming visit tracker
- Feedback/rating system per doctor visit

**T. Feedback & Complaint Management**
- Patient feedback after each visit/discharge
- Complaint ticketing system routed to relevant department head
- Resolution tracking with SLA timers

**U. Vaccination / Immunization Records (OPD extension)**
- Vaccine schedule tracking per patient (esp. pediatric)
- Auto-reminders for due doses

---

## 13. Advanced / Future-Facing Enhancements

**AI & Automation**
- AI-assisted triage suggestions in Emergency module (based on symptoms entered)
- Predictive analytics for patient inflow (helps staffing decisions)
- Smart appointment slot suggestions (least-wait-time recommendation)
- Auto-summarized patient history for doctors (long-history condensing)
- Anomaly detection in billing (fraud/error flagging)

**Interoperability**
- HL7/FHIR-lite data export structure (future compliance with health data standards)
- QR-code based patient ID card for fast check-in

**Mobile Readiness**
- Progressive Web App (PWA) support so the same React frontend installs like a mobile app for patients/doctors
- Push notifications (via PWA service workers) as a lighter alternative to SMS

**DevOps & Reliability**
- CI/CD pipeline (GitHub Actions) for automated testing & deployment
- Environment-based configs (dev/staging/production)
- Centralized error logging/monitoring (e.g., Sentry-style logging)
- Rate limiting & API throttling to prevent abuse

**Testing Strategy**
- Unit tests for backend controllers (Jest)
- API integration tests (Supertest)
- Frontend component tests (React Testing Library)
- Manual usability testing per role persona before each phase release

---

## 14. Deeper Usability & Accessibility Standards

Building on Section 6, for a system efficient across **all department types and user skill levels**:

1. **Onboarding tooltips** — first-time login walkthrough per role, dismissible
2. **Keyboard-navigable forms** — critical for reception/billing staff doing high-volume data entry
3. **Auto-save drafts** — prevents data loss during long forms (patient registration, discharge summary)
4. **Offline-tolerant UX** — queue actions locally and sync when connection restores (useful in low-connectivity hospital basements/wards)
5. **WCAG 2.1 AA compliance** — contrast ratios, alt text, screen-reader-friendly labels
6. **Bilingual UI toggle** — English/Urdu, since ward staff and patients may be more comfortable in Urdu
7. **Print-optimized views** — invoices, prescriptions, and reports should have a clean print layout (separate from screen UI)
8. **Error-prevention over error-correction** — inline validation (e.g., prevent double-booking) rather than after-the-fact error messages
9. **Consistent iconography** — same icon always means the same action across every module (e.g., a bell always = notifications)
10. **Low-cognitive-load emergency screens** — ER module especially should have oversized buttons, minimal text, color-coded urgency — designed for high-stress, fast decision-making

---

*End of PRD — CareSync HMS (Enhanced)*
