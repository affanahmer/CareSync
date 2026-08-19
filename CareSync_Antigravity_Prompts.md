# CareSync — Antigravity Build Prompts
### Sequenced prompts to generate the full Hospital Management System (per CareSync PRD)

**How to use this file:**
Run these prompts **in order**, one at a time, in Antigravity. Each prompt builds on the previous one. Don't skip ahead — later prompts assume earlier modules already exist. After each prompt runs, quickly test the output before moving to the next one.

---

## PHASE 0 — Project Foundation

### Prompt 1: Project Initialization & Architecture
```
Create a full-stack MERN (MongoDB, Express.js, React.js, Node.js) project called
"CareSync" — a Hospital Management System. Set up two folders: /server (Express API)
and /client (React app using Vite + Tailwind CSS).

In /server, set up:
- Express app with CORS, dotenv, morgan logging
- MongoDB connection via Mongoose
- Folder structure: /models, /routes, /controllers, /middleware, /utils, /config
- Global error-handling middleware
- .env.example with PORT, MONGO_URI, JWT_SECRET, EMAIL_USER, EMAIL_PASS

In /client, set up:
- Vite + React + Tailwind CSS
- React Router v6 for routing
- Axios instance with base URL config
- Folder structure: /components, /pages, /layouts, /context, /hooks, /utils, /services
- A base design system: primary color palette (medical blue/teal/white), typography
  scale, spacing scale, and reusable Button, Input, Card, Modal, Badge, Table, and
  Toast components — all built with accessibility in mind (proper labels, focus states,
  keyboard navigation, WCAG 2.1 AA contrast).

Do not build any feature logic yet — just the clean foundational scaffold.
```

### Prompt 2: Authentication & Role-Based Access Control
```
Build the authentication system for CareSync.

Backend:
- User model with fields: name, email, password (hashed via bcrypt), role
  (enum: superadmin, admin, doctor, patient, receptionist, nurse, pharmacist,
  labTech, billingStaff, hrStaff), department, isActive, createdAt
- Routes: POST /api/auth/register, POST /api/auth/login, POST /api/auth/forgot-password,
  POST /api/auth/reset-password
- JWT-based auth middleware (protect routes) and role-based middleware (restrictTo(roles))
- Password reset via emailed OTP (use Nodemailer, mock email service for now)

Frontend:
- Login page, Register page (admin-only, for creating staff accounts), Forgot/Reset
  Password pages
- AuthContext to store logged-in user + JWT in memory/localStorage
- ProtectedRoute component that redirects based on auth status and role
- After login, redirect each role to its own dashboard route (e.g., /doctor/dashboard,
  /admin/dashboard, /patient/dashboard)

Usability requirement: forms must have inline validation, clear error messages,
loading states on submit buttons, and full keyboard navigation.
```

### Prompt 3: Role-Based Dashboard Shells & Navigation
```
Build the dashboard layout shell used across all roles in CareSync.

- A shared DashboardLayout component: collapsible sidebar (icons + labels), top navbar
  with global search bar, notification bell icon, and user profile dropdown (logout,
  settings)
- Sidebar menu items should dynamically render based on the logged-in user's role
  (e.g., Doctor sees "My Appointments", "Patients", "Prescriptions"; Admin sees
  everything; Pharmacist sees "Inventory", "Dispense Queue")
- Each role gets a placeholder dashboard home page with empty stat cards (to be filled
  with real data later) — e.g., "Today's Appointments", "Pending Reports",
  "Low Stock Alerts"
- Add a language toggle (English/Urdu) in the navbar using i18next, with translation
  files scaffolded for at least navbar and sidebar labels
- Ensure the layout is responsive: sidebar collapses to icon-only on tablet, and to a
  bottom nav or hamburger menu on mobile widths
```

---

## PHASE 1 — Core MVP Modules

### Prompt 4: Patient Management (OPD/IPD)
```
Build the Patient Management module for CareSync.

Backend:
- Patient model: MRN (auto-generated unique ID), name, DOB, gender, contact, address,
  bloodGroup, allergies[], medicalHistory[], admissionStatus (OPD/IPD/Discharged),
  assignedWard, assignedBed, createdBy, createdAt
- CRUD routes for patients (create, list with pagination+search, get by ID, update,
  soft-delete)
- Route to admit/discharge a patient (updates admissionStatus, ward, bed)

Frontend:
- Patient registration form (used by receptionist/admin) with validation
- Patient list page with global search (by name/MRN/contact), filters (OPD/IPD/Discharged),
  and pagination
- Patient profile page showing full history, allergies, and a timeline of
  appointments/prescriptions/lab tests (leave placeholders for modules not built yet)
- Admit/Discharge action with ward/bed selection dropdown

Usability requirement: registration form should auto-save as draft every few seconds
so front-desk staff don't lose data on interruption. Use large touch-friendly inputs
since reception staff may use tablets.
```

### Prompt 5: Doctor Profiles & Appointment Scheduling
```
Build the Doctor & Appointment Management module.

Backend:
- Doctor model (extends/links to User): specialization, qualifications, consultationFee,
  availability (array of {day, startTime, endTime, slotDuration})
- Appointment model: patient, doctor, date, time, status (pending/confirmed/completed/
  cancelled), reason, createdBy
- Route to fetch available slots for a doctor on a given date (auto-excludes already
  booked slots)
- CRUD routes for appointments with conflict-prevention (no double-booking same slot)
- Route for doctor's daily/weekly appointment queue

Frontend:
- Doctor directory page (patients/reception browse doctors by specialization)
- Appointment booking flow: select doctor → pick available date/time slot (calendar UI)
  → confirm → success screen
- Doctor's "My Schedule" page: calendar/list view of today's and upcoming appointments,
  with quick actions (mark complete, cancel, add notes)
- Reschedule/Cancel flow with confirmation modal

Usability requirement: booking flow must be completable in 3 clicks or fewer for a
returning patient. Show real-time slot availability so no one books an already-taken slot.
```

### Prompt 6: Notifications & Alerts System
```
Build the Notification system for CareSync.

Backend:
- Notification model: recipient, type (appointment/lab/pharmacy/emergency/system),
  message, isRead, createdAt
- Integrate Socket.io for real-time in-app notifications (emit on appointment booked/
  cancelled, lab report ready, low stock, emergency case registered)
- Integrate Nodemailer for email notifications: appointment confirmation, appointment
  reminder, cancellation notice
- Integrate node-cron for scheduled reminders: send email/notification 24 hours and
  1 hour before an appointment

Frontend:
- Notification bell in navbar with unread count badge
- Dropdown/panel showing recent notifications, mark-as-read, "view all" link
- Toast pop-ups for real-time events while user is active in the app
- Notification preferences page (per user: toggle email vs in-app for each notification type)
```

### Prompt 7: Reports & Analytics Dashboard
```
Build the Reports & Analytics module for CareSync.

Backend:
- Aggregation endpoints (MongoDB aggregation pipeline) for: appointments per day/week/
  month, revenue summary, doctor performance (patients seen, avg rating), bed occupancy
  rate, department-wise patient inflow
- Export endpoints: generate PDF (PDFKit) and Excel (ExcelJS) versions of any report

Frontend:
- Admin analytics dashboard with chart cards (Recharts): line chart for appointment
  trends, bar chart for department-wise load, pie chart for revenue breakdown, stat
  cards for key numbers (today's patients, pending bills, occupied beds)
- Report generation page: pick report type + date range → preview → download as
  PDF/Excel
- Ensure charts are readable at a glance (clear legends, tooltips, no clutter) —
  this page is used by admins for fast decision-making, not deep data exploration
```

---

## PHASE 2 — Department Expansion

### Prompt 8: Pharmacy Management
```
Build the Pharmacy Management module.

Backend:
- Medicine model: name, category, stockQuantity, unit, expiryDate, reorderLevel,
  supplier, pricePerUnit
- Prescription-to-dispense linking: when a prescription is created by a doctor, it
  appears in the pharmacist's dispense queue
- Auto-alert (via existing Notification system) when stockQuantity falls below
  reorderLevel
- CRUD routes for inventory, dispense action (reduces stock + marks prescription
  as fulfilled)

Frontend:
- Pharmacist dashboard: dispense queue (pending prescriptions), inventory table with
  low-stock highlighting (color-coded red/yellow/green)
- Add/Edit medicine form
- Dispense action modal: confirm quantities, auto-deduct stock

Usability requirement: dispense queue should be the pharmacist's default landing view
(most-used action first), with a one-click "Mark Dispensed" button.
```

### Prompt 9: Laboratory & Diagnostics + Radiology
```
Build the Lab & Radiology module (combined diagnostics workflow).

Backend:
- LabTest model: patient, doctor, testType (lab/radiology), testName, status
  (requested/in-progress/completed), reportFile (upload), requestedAt, completedAt
- Route for doctor to request a test, route for lab/radiology staff to update status
  and upload report file
- Auto-notify doctor and patient (via Notification system) when report is marked completed

Frontend:
- Doctor: "Request Test" button on patient profile, test history list
- Lab/Radiology staff dashboard: queue of pending tests, status update actions,
  report file upload (PDF/image)
- Patient/Doctor: view and download completed reports from patient profile

Usability requirement: lab technicians work through many tests per day — the queue
should support bulk status filters (Pending/In Progress/Completed) and quick search
by patient MRN.
```

### Prompt 10: Billing & Payments
```
Build the Billing module.

Backend:
- Bill model: patient, items[] (type: consultation/lab/pharmacy/other, description,
  amount), totalAmount, status (paid/pending/partially-paid), paymentMethod,
  insuranceApplied (boolean), createdAt
- Auto-generate bill line items when: appointment completed (consultation fee),
  test completed (lab fee), medicine dispensed (pharmacy cost)
- Route to record payment (full/partial) and generate PDF invoice

Frontend:
- Billing staff dashboard: list of pending/paid bills with search and filters
- Bill detail page: itemized breakdown, add payment, download invoice PDF
- Patient-facing: "My Bills" page showing invoice history and download option

Usability requirement: itemized bills must be visually clear (grouped by category:
consultation/lab/pharmacy) — avoid a flat unlabeled list, since billing disputes are
common and clarity here matters most.
```

### Prompt 11: Emergency (ER) Module
```
Build the Emergency Room module — optimized for speed and low cognitive load.

Backend:
- EmergencyCase model: patient (or quick-entry minimal fields if unregistered),
  triageLevel (critical/urgent/stable), symptoms, assignedDoctor, status
  (waiting/in-treatment/admitted/discharged), arrivalTime
- Quick-registration route that creates a minimal patient record if the person isn't
  already in the system (name + emergency contact only, full details added later)

Frontend:
- ER intake screen: large oversized buttons, minimal required fields, big
  color-coded triage selector (red/orange/green)
- ER live board: real-time list of all current ER cases sorted by triage level and
  wait time, using Socket.io for live updates across all ER staff screens
- One-tap actions: assign doctor, move to admitted, mark discharged

Usability requirement: this is the highest-stress module in the system. Prioritize
huge tap targets, minimal typing, and color over text wherever possible. Assume the
user may be a nurse working under pressure with one hand free.
```

### Prompt 12: Blood Bank & Ambulance Management
```
Build the Blood Bank and Ambulance modules.

Backend:
- BloodBank model: bloodGroup, unitsAvailable, donorRecords[] (name, contact, lastDonationDate)
- Ambulance model: vehicleNumber, driverName, driverContact, status (available/dispatched/
  maintenance), currentLocation (text field for now)
- Routes for CRUD on both, plus a "request blood unit" route that decrements
  availability and logs the request

Frontend:
- Blood Bank page: stock levels per blood group (visual bar/gauge per group), donor list,
  "Request Unit" action
- Ambulance dashboard: list/grid of ambulances with status badges, dispatch action
  (updates status + logs which case it's assigned to)

Usability requirement: blood stock levels should be visually scannable in under 2
seconds (color-coded low/medium/healthy per blood group) — this is checked frequently
during emergencies.
```

### Prompt 13: HR & Staff Management
```
Build the HR/Staff Management module (admin-only access).

Backend:
- Staff model (extends User): department, designation, joiningDate, shift
  (morning/evening/night), attendanceRecords[] (date, status: present/absent/leave)
- Routes for CRUD on staff, mark attendance, view attendance history/reports

Frontend:
- Admin: staff directory with search/filter by department/role
- Add/Edit staff form
- Attendance marking page (daily roster with quick present/absent/leave toggles)
- Simple attendance summary report (monthly present/absent count per staff member)
```

---

## PHASE 3 — Advanced & Patient-Facing Features

### Prompt 14: Patient Self-Service Portal
```
Build the Patient Self-Service Portal (patient-role frontend).

- Patient dashboard: upcoming appointments, quick "Book Appointment" button, recent
  activity feed
- "My Health Records" page: medical history, allergies, past prescriptions, downloadable
  lab/radiology reports
- "My Bills" page (link to billing module)
- "My Appointments" page: upcoming (with reschedule/cancel) and past (with option to
  leave feedback/rating)
- Profile settings: update contact info, notification preferences, password change

Usability requirement: this is used by non-technical patients of all ages — keep
navigation to a maximum of 5 main sections, use plain language (not medical jargon),
and make the "Book Appointment" action the most prominent element on the dashboard.
```

### Prompt 15: Feedback, Complaints & OT/Surgery Management
```
Build the Feedback/Complaints module and the OT (Operation Theatre) Management module.

Feedback/Complaints Backend & Frontend:
- Feedback model: patient, doctor/department, rating (1-5), comment, createdAt
- Complaint model: raisedBy, department, description, status (open/in-progress/resolved),
  assignedTo, slaDeadline
- Patient-facing feedback form after appointment completion
- Admin complaint ticketing dashboard with status tracking and SLA countdown indicator

OT/Surgery Backend & Frontend:
- Surgery model: patient, surgeon, assistingStaff[], otRoom, scheduledStart, scheduledEnd,
  status (scheduled/in-progress/completed/cancelled), preOpChecklist[], postOpNotes
- OT calendar view showing room bookings and preventing double-booking
- Pre-op checklist form and post-op notes entry for surgical staff
```

### Prompt 16: Insurance/TPA & Telemedicine
```
Build the Insurance/TPA module and basic Telemedicine scheduling.

Insurance:
- InsurancePolicy model: patient, provider, policyNumber, coverageDetails, validTill
- Link insurance to billing: when generating a bill, allow marking items as
  insurance-covered vs out-of-pocket, track claim status (submitted/approved/rejected)

Telemedicine:
- Extend Appointment model with a "mode" field (in-person/video)
- Video appointment page: embed a placeholder video call component (structure ready
  for WebRTC or a third-party SDK integration later)
- Post-call: doctor can issue a digital prescription directly from the call screen
```

### Prompt 17: Admin Control Panel & Audit Logs
```
Build the full Admin Control Panel.

Backend:
- AuditLog model: user, action, targetModule, targetId, timestamp
- Middleware to auto-log key actions (create/update/delete) across all modules
- Admin-only routes to view/filter audit logs

Frontend:
- Admin panel: manage all users across every role (activate/deactivate, edit role,
  reset password)
- System settings page: hospital info, working hours, notification templates
- Audit log viewer with filters (by user, module, date range)
- Global system health widget: total users, active sessions, recent errors (placeholder
  for real monitoring integration)
```

---

## PHASE 4 — Polish, Accessibility & Deployment Readiness

### Prompt 18: Accessibility, Responsiveness & Multilingual Pass
```
Do a full accessibility and responsiveness pass across the entire CareSync frontend.

- Audit all forms/buttons/inputs for proper ARIA labels and keyboard navigation
- Ensure color contrast meets WCAG 2.1 AA across all pages (especially status badges
  and the ER triage colors)
- Complete Urdu translations for every module (not just navbar/sidebar) using the
  existing i18next setup
- Test and fix responsive breakpoints for all dashboards on tablet and mobile widths
- Add print-optimized CSS for invoices, prescriptions, and reports (separate from
  screen styles)
- Add onboarding tooltips for first-time users per role (dismissible, shown once)
```

### Prompt 19: Testing Suite
```
Set up automated testing for CareSync.

Backend:
- Jest + Supertest: write unit tests for auth, appointment conflict-prevention logic,
  and billing calculation logic
- Integration tests for the critical booking flow (create patient → book appointment →
  receive notification)

Frontend:
- React Testing Library: component tests for Button, Modal, Form validation, and the
  appointment booking flow
- Basic smoke test ensuring each role's dashboard renders without crashing after login
```

### Prompt 20: PWA & Deployment Setup
```
Prepare CareSync for deployment.

- Convert the React frontend into a PWA (installable, offline-tolerant for basic
  cached views, service worker for push notifications)
- Set up environment configs for dev/staging/production
- Create a GitHub Actions CI/CD pipeline: run tests on push, build on merge to main,
  deploy backend (e.g., Render/Railway) and frontend (e.g., Vercel/Netlify)
- Add rate limiting middleware (express-rate-limit) on all public-facing API routes
- Final README with setup instructions, environment variables list, and module overview
```

---

## Notes for Execution

- Always test each module's happy path AND at least one edge case (e.g., double-booking
  an appointment, dispensing more stock than available) before moving to the next prompt.
- If Antigravity generates code that doesn't match the PRD's role permissions, correct
  it immediately in that same prompt cycle — don't let permission bugs carry forward.
- Keep committing to Git after each successful prompt/module so you always have a
  working rollback point.
- For your CV/portfolio, screenshot each completed module dashboard as you go — you'll
  want visuals for your project showcase later.

*End of Prompts File — CareSync Antigravity Build Sequence*
