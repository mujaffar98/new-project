# Brahma Valley - Wireframe Descriptions

This document provides detailed written descriptions of key screens for the Brahma Valley mobile app (Flutter) and admin console (React). These serve as low-fidelity wireframe specifications for UI/UX implementation.

---

## Design System Overview

### Branding
- **Primary Color**: Deep Blue (#1A237E) - Trust, academic excellence
- **Secondary Color**: Saffron Orange (#FF6F00) - Energy, enthusiasm
- **Accent Color**: Teal (#00897B) - Growth, balance
- **Background**: White (#FFFFFF) / Dark (#121212)
- **Text**: 
  - Light mode: Dark Gray (#212121)
  - Dark mode: White (#FFFFFF)

### Typography
- **Headers**: Poppins Bold (24-32px)
- **Subheaders**: Poppins SemiBold (18-20px)
- **Body**: Inter Regular (14-16px)
- **Caption**: Inter Light (12px)

### Icons
- Material Icons / Font Awesome
- Rounded style for friendliness
- Consistent 24px size for navigation

### Theme Support
All screens support both Light and Dark modes with smooth transitions.

---

## Mobile App (Flutter) - Student Interface

### 1. Login Screen

**Layout:**
```
┌─────────────────────────────────┐
│                                 │
│    [Brahma Valley Logo]         │
│    "Education Reimagined"       │
│                                 │
│    ┌─────────────────────┐     │
│    │ 📧 Email            │     │
│    └─────────────────────┘     │
│                                 │
│    ┌─────────────────────┐     │
│    │ 🔒 Password         │     │
│    └─────────────────────┘     │
│                                 │
│    [ ] Remember Me              │
│    Forgot Password? →           │
│                                 │
│    ┌─────────────────────┐     │
│    │      LOGIN          │     │
│    └─────────────────────┘     │
│                                 │
│    ─── Or continue with ───     │
│                                 │
│    [G] [F] [📱]                 │
│                                 │
│    Don't have account? Sign Up  │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Logo at top (animated on load)
- Email input field with validation
- Password field with show/hide toggle
- Remember me checkbox
- Forgot password link (navigates to reset flow)
- Primary login button (full-width, rounded)
- Social login options (Google, Facebook, Phone)
- Sign-up link for new users
- Background: Gradient (Primary to Secondary color)

**Interactions:**
- Form validation on blur
- Loading spinner on button during authentication
- Error messages below fields
- Biometric login option (fingerprint/face ID) if enabled

---

### 2. Student Dashboard (Home Screen)

**Layout:**
```
┌─────────────────────────────────┐
│ ☰  Brahma Valley    🔔 🌙 👤   │
├─────────────────────────────────┤
│                                 │
│ Hello, John Doe! 👋             │
│ Computer Science - 3rd Year     │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Quick Actions               │ │
│ │ [📅 Timetable] [📝 Assign] │ │
│ │ [✓ Attend]     [📊 Marks]  │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📊 Attendance Overview      │ │
│ │ ━━━━━━━━━━━━━━━━━━ 85%     │ │
│ │ 🟢 Above Minimum (75%)      │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📝 Pending Assignments (3)  │ │
│ │ ┌─────────────────────────┐ │ │
│ │ │ Data Structures Lab     │ │ │
│ │ │ Due: Dec 20, 2024       │ │ │
│ │ │ 🔴 High Priority        │ │ │
│ │ └─────────────────────────┘ │ │
│ │ [View All →]                │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📢 Latest Notices (2)       │ │
│ │ • Mid-term exam schedule... │ │
│ │ • Holiday notification...   │ │
│ │ [View All →]                │ │
│ └─────────────────────────────┘ │
│                                 │
│ [💬 Chat Assistant]             │
│                                 │
└─────────────────────────────────┘
│ [🏠] [📚] [📅] [👤] [More]     │
└─────────────────────────────────┘
```

**Elements:**
- **Header Bar:**
  - Hamburger menu (left)
  - App logo/title (center)
  - Notification bell with badge (right)
  - Theme toggle (moon/sun icon)
  - Profile avatar (right)

- **Greeting Section:**
  - Personalized welcome message
  - Course and year info
  - Profile picture thumbnail

- **Quick Actions Grid:**
  - 2x2 grid of large icon buttons
  - Timetable, Assignments, Attendance, Marks
  - Color-coded icons

- **Attendance Widget:**
  - Circular progress indicator
  - Percentage display
  - Status indicator (green/yellow/red)
  - Tap to view details

- **Pending Assignments Card:**
  - List of upcoming assignments (top 3)
  - Due date and priority indicator
  - "View All" link

- **Latest Notices Card:**
  - Scrollable notice preview
  - Read/unread indicator
  - "View All" link

- **Floating Chat Button:**
  - Fixed bottom-right
  - AI assistant icon
  - Badge for unread messages

- **Bottom Navigation:**
  - Home, Subjects, Calendar, Profile, More
  - Active state indication

**Interactions:**
- Pull-to-refresh functionality
- Swipeable cards
- Animated transitions between screens
- Real-time notification updates

---

### 3. Attendance Screen

**Layout:**
```
┌─────────────────────────────────┐
│ ← Attendance            📊 📥   │
├─────────────────────────────────┤
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Overall: 85% ━━━━━━━━━━━ ✓ │ │
│ │ Present: 68 | Absent: 12    │ │
│ └─────────────────────────────┘ │
│                                 │
│ [All] [This Month] [Custom ▼]  │
│                                 │
│ Subject-wise Breakdown:         │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Data Structures (CS301)     │ │
│ │ ━━━━━━━━━━━━━━━ 92%        │ │
│ │ 23/25 classes               │ │
│ │ Last: Dec 12, Present ✓     │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Algorithms (CS302)          │ │
│ │ ━━━━━━━━━━━ 80%            │ │
│ │ 20/25 classes               │ │
│ │ Last: Dec 13, Present ✓     │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Database Systems (CS303)    │ │
│ │ ━━━━━━━━━━━━━ 84%          │ │
│ │ 21/25 classes               │ │
│ │ Last: Dec 14, Absent ✗      │ │
│ └─────────────────────────────┘ │
│                                 │
│ [View Calendar View]            │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- **Header:**
  - Back button
  - Title: "Attendance"
  - Stats icon (shows charts)
  - Download/export icon

- **Overall Summary Card:**
  - Large percentage display
  - Linear progress bar
  - Present/Absent count
  - Status badge (Above/Below minimum)

- **Filter Tabs:**
  - All, This Month, Custom date range
  - Active tab indication

- **Subject Cards:**
  - Subject name and code
  - Progress bar with percentage
  - Attendance fraction (present/total)
  - Last session info with status
  - Expandable to show session details

- **Action Button:**
  - Switch to calendar view
  - Alternative: List/Grid toggle

**Interactions:**
- Tap subject card to expand details
- Swipe card left for quick actions
- Calendar icon shows monthly view
- Filter by date range
- Export to PDF functionality

---

### 4. Assignments Screen

**Layout:**
```
┌─────────────────────────────────┐
│ ← Assignments          🔍 ⋮     │
├─────────────────────────────────┤
│                                 │
│ [Pending] [Submitted] [Graded] │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🔴 HIGH PRIORITY            │ │
│ │ Data Structures Assignment 3│ │
│ │ CS301 • Dr. Smith           │ │
│ │                             │ │
│ │ Topic: Binary Search Trees  │ │
│ │ Due: Dec 20, 2024           │ │
│ │ ⏰ 5 days left              │ │
│ │ Max Marks: 20               │ │
│ │                             │ │
│ │ [View Details] [Start Work] │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🟡 MEDIUM PRIORITY          │ │
│ │ Algorithms Lab Report       │ │
│ │ CS302 • Dr. Johnson         │ │
│ │                             │ │
│ │ Topic: Sorting Algorithms   │ │
│ │ Due: Dec 22, 2024           │ │
│ │ ⏰ 7 days left              │ │
│ │ Max Marks: 15               │ │
│ │                             │ │
│ │ [View Details] [Start Work] │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🟢 SUBMITTED                │ │
│ │ Database Design Project     │ │
│ │ CS303 • Dr. Williams        │ │
│ │                             │ │
│ │ Submitted: Dec 10, 2024     │ │
│ │ Status: Under Review        │ │
│ │ [View Submission]           │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- **Header:**
  - Back button
  - Title: "Assignments"
  - Search icon
  - More options menu

- **Status Tabs:**
  - Pending, Submitted, Graded
  - Badge count on each tab
  - Smooth tab transitions

- **Assignment Cards:**
  - Priority indicator (color-coded)
  - Assignment title
  - Subject code and instructor
  - Topic/description preview
  - Due date with countdown
  - Max marks
  - Status badge
  - Action buttons

- **Priority Colors:**
  - 🔴 Red: Due within 3 days
  - 🟡 Yellow: Due within 7 days
  - 🟢 Green: Submitted/Graded

**Interactions:**
- Pull-to-refresh
- Swipe card for quick submit
- Tap "View Details" for full description
- Tap "Start Work" for submission screen
- Filter and sort options in menu

---

### 5. Assignment Submission Screen

**Layout:**
```
┌─────────────────────────────────┐
│ ← Submit Assignment             │
├─────────────────────────────────┤
│                                 │
│ Data Structures Assignment 3    │
│ CS301 • Due: Dec 20, 2024       │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Assignment Details          │ │
│ │ ─────────────────────────── │ │
│ │ Implement a Binary Search   │ │
│ │ Tree with insert, delete,   │ │
│ │ and search operations...    │ │
│ │ [Read Full Description →]   │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📎 Attachments (2)          │ │
│ │ • assignment_brief.pdf      │ │
│ │ • sample_code.zip           │ │
│ └─────────────────────────────┘ │
│                                 │
│ Your Submission:                │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📁 Upload Files             │ │
│ │                             │ │
│ │     [+]                     │ │
│ │  Tap to add files           │ │
│ │  (PDF, DOC, ZIP, max 10MB)  │ │
│ │                             │ │
│ └─────────────────────────────┘ │
│                                 │
│ Uploaded Files (0):             │
│ (Empty)                         │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📝 Remarks (Optional)       │ │
│ │ ┌─────────────────────────┐ │ │
│ │ │                         │ │ │
│ │ │                         │ │ │
│ │ └─────────────────────────┘ │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │    SUBMIT ASSIGNMENT        │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- **Header:**
  - Back button
  - Title: "Submit Assignment"

- **Assignment Info:**
  - Title, subject, due date
  - Quick info display

- **Details Card:**
  - Expandable description
  - "Read Full" expands to modal

- **Attachments Section:**
  - List of files from faculty
  - Downloadable links

- **Upload Area:**
  - Drag-and-drop zone (web)
  - File picker button (mobile)
  - File type and size restrictions
  - Upload progress indicator

- **Uploaded Files List:**
  - File names with icons
  - Size and upload time
  - Remove button for each file

- **Remarks Field:**
  - Optional text area
  - Character limit indication

- **Submit Button:**
  - Disabled until file uploaded
  - Confirmation dialog before submit
  - Success feedback

**Interactions:**
- Multiple file selection
- Upload progress tracking
- Remove individual files
- Form validation
- Submission confirmation

---

### 6. Timetable Screen

**Layout:**
```
┌─────────────────────────────────┐
│ ← Timetable      [Week ▼] 🔔   │
├─────────────────────────────────┤
│                                 │
│ ◄ Week: Dec 15-21, 2024 ►      │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ MON  TUE  WED  THU  FRI     │ │
│ │  15   16   17   18   19     │ │
│ │  ●    ○    ○    ○    ○      │ │
│ └─────────────────────────────┘ │
│                                 │
│ Monday, Dec 15, 2024            │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 09:00 - 10:00 AM            │ │
│ │ 📘 Data Structures (CS301)  │ │
│ │ 👨‍🏫 Dr. Smith                │ │
│ │ 📍 Room 301, Block A        │ │
│ │ 🟢 Lecture                  │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 10:15 - 11:15 AM            │ │
│ │ 📗 Algorithms (CS302)       │ │
│ │ 👨‍🏫 Dr. Johnson              │ │
│ │ 📍 Room 305, Block A        │ │
│ │ 🟢 Lecture                  │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 11:30 - 01:00 PM            │ │
│ │ 💻 Database Lab (CS303)     │ │
│ │ 👨‍🏫 Dr. Williams             │ │
│ │ 📍 Lab 1, Block B           │ │
│ │ 🔵 Practical                │ │
│ └─────────────────────────────┘ │
│                                 │
│ [Export] [Set Reminders]        │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- **Header:**
  - Back button
  - Title: "Timetable"
  - View selector (Day/Week/Month)
  - Notification settings

- **Week Navigator:**
  - Current week display
  - Left/right arrows for navigation
  - Quick jump to today

- **Day Selector:**
  - Horizontal scrollable days
  - Current day highlighted
  - Dot indicators for classes

- **Class Cards:**
  - Time slot
  - Subject name and code
  - Faculty name with icon
  - Room location
  - Class type (Lecture/Lab/Tutorial)
  - Color-coded by subject

- **Action Buttons:**
  - Export to calendar
  - Set class reminders
  - Share timetable

**Interactions:**
- Swipe between days
- Tap card for class details
- Long-press for quick actions
- Sync with device calendar
- Set notification preferences

---

### 7. Marks/Results Screen

**Layout:**
```
┌─────────────────────────────────┐
│ ← Marks & Results    📊 📥      │
├─────────────────────────────────┤
│                                 │
│ Semester: 5 (Current) ▼         │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🎯 Overall Performance      │ │
│ │                             │ │
│ │      CGPA: 8.5              │ │
│ │      SGPA: 8.7              │ │
│ │                             │ │
│ │ Percentile: 87th            │ │
│ └─────────────────────────────┘ │
│                                 │
│ Subject-wise Marks:             │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Data Structures (CS301)     │ │
│ │ ─────────────────────────── │ │
│ │ Mid-term:      38/40  (95%) │ │
│ │ Assignments:   85/100 (85%) │ │
│ │ Attendance:    10/10  (100%)│ │
│ │ End-term:      Pending      │ │
│ │ ─────────────────────────── │ │
│ │ Total:         133/150      │ │
│ │ Grade:         A+           │ │
│ │ [View Details →]            │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Algorithms (CS302)          │ │
│ │ ─────────────────────────── │ │
│ │ Mid-term:      35/40  (87%) │ │
│ │ Assignments:   78/100 (78%) │ │
│ │ Attendance:    8/10   (80%) │ │
│ │ End-term:      Pending      │ │
│ │ ─────────────────────────── │ │
│ │ Total:         121/150      │ │
│ │ Grade:         A            │ │
│ │ [View Details →]            │ │
│ └─────────────────────────────┘ │
│                                 │
│ [Download Report Card]          │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- **Header:**
  - Back button
  - Title: "Marks & Results"
  - Analytics icon
  - Download icon

- **Semester Selector:**
  - Dropdown for semester selection
  - Shows current by default

- **Performance Summary:**
  - CGPA (Cumulative GPA)
  - SGPA (Semester GPA)
  - Percentile ranking
  - Visual graph (optional)

- **Subject Cards:**
  - Subject name and code
  - Breakdown of marks:
    - Mid-term exam
    - Assignments/Projects
    - Attendance
    - End-term exam
  - Total marks and percentage
  - Grade (A+, A, B+, etc.)
  - "View Details" link

- **Download Button:**
  - Generate PDF report card
  - Share functionality

**Interactions:**
- Expand card for detailed breakdown
- Semester comparison view
- Graphical representation toggle
- Share results with guardians
- Download as PDF

---

### 8. AI Chatbot Screen

**Layout:**
```
┌─────────────────────────────────┐
│ ← BV Assistant      🌐 ⋮        │
├─────────────────────────────────┤
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🤖                          │ │
│ │ Hi John! I'm your smart     │ │
│ │ assistant. How can I help?  │ │
│ │                   10:30 AM  │ │
│ └─────────────────────────────┘ │
│                                 │
│       ┌─────────────────────┐   │
│       │ Show my attendance  │   │
│       │           10:31 AM  │   │
│       └─────────────────────┘   │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🤖                          │ │
│ │ Your current attendance is  │ │
│ │ 85% across all subjects.    │ │
│ │                             │ │
│ │ CS301: 92% 🟢              │ │
│ │ CS302: 80% 🟡              │ │
│ │ CS303: 84% 🟢              │ │
│ │                             │ │
│ │ [View Full Details]         │ │
│ │                   10:31 AM  │ │
│ └─────────────────────────────┘ │
│                                 │
│       ┌─────────────────────┐   │
│       │ Any assignments due │   │
│       │ this week?          │   │
│       │           10:32 AM  │   │
│       └─────────────────────┘   │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 🤖                          │ │
│ │ Yes, you have 2 assignments │ │
│ │ due this week:              │ │
│ │                             │ │
│ │ 1. CS301 - BST (Dec 20)     │ │
│ │ 2. CS302 - Report (Dec 22)  │ │
│ │                             │ │
│ │ [View Assignments]          │ │
│ │                   10:32 AM  │ │
│ └─────────────────────────────┘ │
│                                 │
├─────────────────────────────────┤
│ 📎 Type a message...      [🎤] │
└─────────────────────────────────┘
```

**Elements:**
- **Header:**
  - Back button
  - Title: "BV Assistant"
  - Language selector
  - More options (clear chat, settings)

- **Chat Messages:**
  - Bot messages (left-aligned, light background)
  - User messages (right-aligned, accent color)
  - Timestamps
  - Bot avatar icon
  - Action buttons in bot messages
  - Loading indicator (typing...)

- **Quick Actions (on start):**
  - Suggested queries as chips
  - "Show attendance"
  - "Upcoming assignments"
  - "Timetable today"
  - "Fee status"

- **Input Area:**
  - Text input field
  - Attachment button
  - Voice input button
  - Send button

**Interactions:**
- Smooth scrolling
- Auto-scroll to bottom on new message
- Tap action buttons for deep links
- Voice input for queries
- Copy message text
- Share conversation
- Clear chat history

---

## Mobile App (Flutter) - Faculty Interface

### 9. Faculty Dashboard

**Layout:**
```
┌─────────────────────────────────┐
│ ☰  Brahma Valley    🔔 🌙 👤   │
├─────────────────────────────────┤
│                                 │
│ Welcome back, Dr. Smith! 👋     │
│ Computer Science Department     │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Today's Schedule            │ │
│ │ ┌─────────────────────────┐ │ │
│ │ │ 09:00 AM - CS301        │ │ │
│ │ │ Room 301, Block A       │ │ │
│ │ │ [Mark Attendance]       │ │ │
│ │ └─────────────────────────┘ │ │
│ │ ┌─────────────────────────┐ │ │
│ │ │ 02:00 PM - CS301 Lab    │ │ │
│ │ │ Lab 1, Block B          │ │ │
│ │ └─────────────────────────┘ │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📝 Pending Tasks            │ │
│ │ • 15 assignments to grade   │ │
│ │ • 3 attendance sessions     │ │
│ │ • 5 student queries         │ │
│ └─────────────────────────────┘ │
│                                 │
│ Quick Actions:                  │
│ [📋 Subjects] [✓ Attendance]   │
│ [📝 Assignments] [📊 Reports]  │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📢 Department Notices       │ │
│ │ • Faculty meeting on Dec 20 │ │
│ │ • Exam schedule finalized   │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Similar header to student app
- Personalized greeting with department
- Today's class schedule with quick actions
- Pending tasks summary
- Quick action buttons
- Department-specific notices
- Bottom navigation (Dashboard, Subjects, Attendance, Profile, More)

---

### 10. Mark Attendance Screen (Faculty)

**Layout:**
```
┌─────────────────────────────────┐
│ ← Mark Attendance      💾 📊    │
├─────────────────────────────────┤
│                                 │
│ Data Structures (CS301)         │
│ Dec 15, 2024 • 09:00-10:00 AM   │
│ Room 301, Block A               │
│                                 │
│ [All] [Present] [Absent] [Late] │
│                                 │
│ 🔍 Search students...           │
│                                 │
│ Enrolled: 45 students           │
│ Present: 38 • Absent: 7         │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ ☑ John Doe (STU001)         │ │
│ │   Present [P] [A] [L] [E]   │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ ☑ Jane Smith (STU002)       │ │
│ │   Present [P] [A] [L] [E]   │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ ☐ Mike Johnson (STU003)     │ │
│ │   Absent  [P] [A] [L] [E]   │ │
│ └─────────────────────────────┘ │
│                                 │
│ [Select All Present]            │
│                                 │
│ ┌─────────────────────────────┐ │
│ │     SAVE ATTENDANCE          │ │
│ └─────────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Class details at top
- Filter tabs (All, Present, Absent, Late)
- Search functionality
- Quick stats (enrolled, present, absent)
- Student list with checkboxes
- Quick action buttons: [P]resent, [A]bsent, [L]ate, [E]xcused
- Bulk actions (Select All Present)
- Save button (disabled until changes made)

**Interactions:**
- Swipe student row for quick mark
- Tap status button to toggle
- Search by name or student ID
- Sort by name/ID
- Auto-save on exit (with confirmation)

---

### 11. Grade Assignments Screen (Faculty)

**Layout:**
```
┌─────────────────────────────────┐
│ ← Grade Submission              │
├─────────────────────────────────┤
│                                 │
│ BST Assignment - John Doe       │
│ CS301 • Submitted: Dec 14, 2024 │
│ Max Marks: 20                   │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📎 Submitted Files          │ │
│ │ • bst_implementation.zip    │ │
│ │ • report.pdf                │ │
│ │ [Download All]              │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 💬 Student Remarks          │ │
│ │ "I've implemented all       │ │
│ │ required methods with       │ │
│ │ test cases."                │ │
│ └─────────────────────────────┘ │
│                                 │
│ Grading:                        │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ Marks Obtained:             │ │
│ │ ┌─────────────────────────┐ │ │
│ │ │         18              │ │ │
│ │ └─────────────────────────┘ │ │
│ │ Out of 20                   │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 📝 Feedback                 │ │
│ │ ┌─────────────────────────┐ │ │
│ │ │ Excellent work! All     │ │ │
│ │ │ operations correctly    │ │ │
│ │ │ implemented. Minor      │ │ │
│ │ │ improvement: Add more   │ │ │
│ │ │ edge case tests.        │ │ │
│ │ └─────────────────────────┘ │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │       SUBMIT GRADE          │ │
│ └─────────────────────────────┘ │
│                                 │
│ ◄ Previous    [15/15]    Next ► │
│                                 │
└─────────────────────────────────┘
```

**Elements:**
- Assignment and student info
- Submitted files with download links
- Student remarks section
- Marks input field with validation
- Feedback text area
- Submit button
- Navigation to previous/next submission
- Progress indicator (current/total)

**Interactions:**
- View/download submitted files
- Input marks (with validation)
- Rich text feedback editor
- Navigate between submissions
- Save draft (auto-save)
- Bulk grading tools

---

## Admin Console (React Web) - Desktop Interface

### 12. Admin Dashboard

**Layout:**
```
┌────────────────────────────────────────────────────────────┐
│ ☰  Brahma Valley Admin     🔍 Search...    🔔 👤 ⚙️       │
├────────────────────────────────────────────────────────────┤
│ │                                                          │
│ │ Dashboard                                       Semester 5│
│ │                                                          │
│ │ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│ │ │  1,245   │ │   187    │ │    12    │ │   95%    │  │
│ │ │ Students │ │ Faculty  │ │  Depts   │ │ Attend.  │  │
│ │ │ ▲ 5.2%   │ │ ▲ 2.1%   │ │ →        │ │ ▼ 1.3%   │  │
│ │ └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│ │                                                          │
│ │ ┌─────────────────────────┐ ┌──────────────────────┐  │
│ │ │ 📊 Attendance Trends    │ │ 📈 Academic         │  │
│ │ │                         │ │    Performance       │  │
│ │ │ [Line Chart]            │ │                      │  │
│ │ │                         │ │ [Bar Chart]          │  │
│ │ │ Last 30 days            │ │ By Department        │  │
│ │ └─────────────────────────┘ └──────────────────────┘  │
│ │                                                          │
│ │ ┌─────────────────────────┐ ┌──────────────────────┐  │
│ │ │ 🔔 Recent Activities    │ │ 📅 Upcoming Events   │  │
│ │ │ • Student registered... │ │ • Mid-term exams...  │  │
│ │ │ • Faculty updated...    │ │ • Sports day...      │  │
│ │ │ • Assignment graded...  │ │ • Alumni meet...     │  │
│ │ │ [View All →]            │ │ [Manage Events →]    │  │
│ │ └─────────────────────────┘ └──────────────────────┘  │
│ │                                                          │
│ │ ┌────────────────────────────────────────────────────┐ │
│ │ │ 🎫 Support Tickets                                 │ │
│ │ │ Open: 23 | In Progress: 12 | Resolved: 145        │ │
│ │ │ [View Ticket Dashboard →]                          │ │
│ │ └────────────────────────────────────────────────────┘ │
│ │                                                          │
└────────────────────────────────────────────────────────────┘
│ 🏠 Dashboard │ 👥 Users │ 📚 Academics │ 📊 Reports │ ⚙️  │
└────────────────────────────────────────────────────────────┘
```

**Elements:**
- **Top Navigation Bar:**
  - Logo and title
  - Global search
  - Notifications bell
  - Profile avatar
  - Settings icon

- **Sidebar (Left):**
  - Dashboard (active)
  - User Management (Students, Faculty, Admins)
  - Academic Management (Departments, Courses, Subjects)
  - Operations (Attendance, Assignments, Exams)
  - Communication (Notices, Events)
  - Finance (Fees, Reports)
  - Support (Tickets, Chatbot KB)
  - Reports & Analytics
  - Settings

- **Main Content Area:**
  - Page title and semester selector
  - KPI cards (metrics with trend indicators)
  - Chart widgets (attendance trends, performance)
  - Activity feed
  - Upcoming events
  - Quick links to common tasks

**Design Notes:**
- Clean, modern interface
- Card-based layout
- Responsive grid system
- Subtle shadows for depth
- Consistent spacing (8px grid)
- Color-coded status indicators

---

### 13. Student Management Screen

**Layout:**
```
┌────────────────────────────────────────────────────────────┐
│ ☰  Brahma Valley Admin     🔍 Search...    🔔 👤 ⚙️       │
├────────────────────────────────────────────────────────────┤
│ │ Students                                                  │
│ │                                                           │
│ │ [+ Add Student]  [📥 Import]  [📤 Export]  [🔽 Filters] │
│ │                                                           │
│ │ 🔍 Search by name, ID, email...          [Show: 20 ▼]   │
│ │                                                           │
│ │ ┌──────────────────────────────────────────────────────┐│
│ │ │ ID ↕│Name ↕│Dept ↕│Year│Email│Status│Actions        ││
│ │ ├──────────────────────────────────────────────────────┤│
│ │ │STU001│John Doe│CS│3│john@...│Active│[✏️][🗑️][👁️]││
│ │ │STU002│Jane S. │EE│2│jane@...│Active│[✏️][🗑️][👁️]││
│ │ │STU003│Mike J. │ME│4│mike@...│Inactive│[✏️][🗑️][👁️]││
│ │ │STU004│Sarah W.│CS│1│sarah@..│Active│[✏️][🗑️][👁️]││
│ │ │...                                                   ││
│ │ └──────────────────────────────────────────────────────┘│
│ │                                                           │
│ │ Showing 1-20 of 1,245 students    [◄][1][2][3]...[►]    │
│ │                                                           │
└────────────────────────────────────────────────────────────┘
```

**Elements:**
- Page title: "Students"
- Action buttons:
  - Add Student (opens modal)
  - Import (CSV/Excel upload)
  - Export (download current view)
  - Filters (department, year, status)
- Search bar with autocomplete
- Results per page dropdown
- Data table:
  - Sortable columns
  - Row selection checkboxes
  - Action buttons (Edit, Delete, View Profile)
  - Status badges
- Pagination controls

**Interactions:**
- Click row to view full profile
- Bulk actions (select multiple, delete/export)
- Inline editing for quick changes
- Filter combinations
- Advanced search modal

---

### 14. Add/Edit Student Modal

**Layout:**
```
┌────────────────────────────────────┐
│ Add New Student              [✕]   │
├────────────────────────────────────┤
│                                    │
│ [Personal] [Academic] [Guardian]   │
│                                    │
│ Personal Information:              │
│                                    │
│ First Name *                       │
│ ┌────────────────────────────────┐ │
│ │ John                           │ │
│ └────────────────────────────────┘ │
│                                    │
│ Last Name *                        │
│ ┌────────────────────────────────┐ │
│ │ Doe                            │ │
│ └────────────────────────────────┘ │
│                                    │
│ Email *                            │
│ ┌────────────────────────────────┐ │
│ │ john.doe@example.com           │ │
│ └────────────────────────────────┘ │
│                                    │
│ Phone                              │
│ ┌────────────────────────────────┐ │
│ │ +91 98765 43210                │ │
│ └────────────────────────────────┘ │
│                                    │
│ Blood Group                        │
│ [A+ ▼]                             │
│                                    │
│ Date of Birth *                    │
│ [📅 01/15/2003]                    │
│                                    │
│ Address                            │
│ ┌────────────────────────────────┐ │
│ │                                │ │
│ └────────────────────────────────┘ │
│                                    │
│ [Cancel]              [Save & Next]│
│                                    │
└────────────────────────────────────┘
```

**Elements:**
- Modal dialog (centered, overlay)
- Close button (top-right)
- Tab navigation (Personal, Academic, Guardian)
- Form fields with validation
- Required field indicators (*)
- Input types:
  - Text inputs
  - Email with validation
  - Phone number with formatting
  - Dropdown selectors
  - Date picker
  - Text area
- Action buttons:
  - Cancel (closes modal)
  - Save & Next (validates and moves to next tab)
  - Save & Close (on last tab)

**Validation:**
- Real-time field validation
- Error messages below fields
- Disable submit until valid
- Duplicate email detection

---

### 15. Chatbot Knowledge Base Management

**Layout:**
```
┌────────────────────────────────────────────────────────────┐
│ ☰  Brahma Valley Admin     🔍 Search...    🔔 👤 ⚙️       │
├────────────────────────────────────────────────────────────┤
│ │ Chatbot Knowledge Base                                    │
│ │                                                           │
│ │ [+ New Article] [📁 Categories] [🔄 Regenerate Embed.]   │
│ │                                                           │
│ │ ┌─────────────────┐ ┌─────────────────────────────────┐ │
│ │ │ Categories      │ │ Articles                        │ │
│ │ │                 │ │                                 │ │
│ │ │ ▼ General       │ │ 🔍 Search articles...           │ │
│ │ │   • FAQs (45)   │ │                                 │ │
│ │ │   • Policies    │ │ [All] [Published] [Draft]      │ │
│ │ │                 │ │                                 │ │
│ │ │ ▼ Academic      │ │ ┌─────────────────────────────┐ │ │
│ │ │   • Admission   │ │ │ How to submit assignment?   │ │ │
│ │ │   • Exams (32)  │ │ │ 📂 Academic > Assignments   │ │ │
│ │ │   • Assignments │ │ │ 🌐 EN | Views: 234 | 🟢    │ │ │
│ │ │   • Attendance  │ │ │ [Edit] [Duplicate] [Delete] │ │ │
│ │ │                 │ │ └─────────────────────────────┘ │ │
│ │ │ ▼ Administrative│ │                                 │ │
│ │ │   • Fees (18)   │ │ ┌─────────────────────────────┐ │ │
│ │ │   • Certificates│ │ │ What is exam eligibility?   │ │ │
│ │ │   • Documents   │ │ │ 📂 Academic > Exams         │ │ │
│ │ │                 │ │ │ 🌐 EN | Views: 567 | 🟢    │ │ │
│ │ │ [+ Category]    │ │ │ [Edit] [Duplicate] [Delete] │ │ │
│ │ │                 │ │ └─────────────────────────────┘ │ │
│ │ └─────────────────┘ │                                 │ │
│ │                     │ Showing 1-10 of 156   [◄][1][►]│ │
│ │                     └─────────────────────────────────┘ │
│ │                                                           │
│ │ ┌─────────────────────────────────────────────────────┐ │
│ │ │ 📊 KB Analytics                                     │ │
│ │ │ • Total Articles: 156                               │ │
│ │ │ • Published: 142 | Draft: 14                        │ │
│ │ │ • Total Views: 12,453                               │ │
│ │ │ • Avg. Confidence: 87%                              │ │
│ │ │ [View Detailed Analytics →]                         │ │
│ │ └─────────────────────────────────────────────────────┘ │
│ │                                                           │
└────────────────────────────────────────────────────────────┘
```

**Elements:**
- **Left Sidebar: Categories**
  - Tree view of categories
  - Expandable/collapsible
  - Article count per category
  - Add category button

- **Main Area: Articles List**
  - Search bar
  - Status filter tabs
  - Article cards with:
    - Title
    - Category breadcrumb
    - Language indicator
    - View count
    - Status badge (published/draft)
    - Action buttons
  - Pagination

- **Bottom: Analytics Widget**
  - Key metrics
  - Link to detailed analytics

**Interactions:**
- Click category to filter articles
- Drag-drop to reorganize categories
- Bulk operations on articles
- Preview article before publishing
- Version history tracking

---

### 16. Edit KB Article Screen

**Layout:**
```
┌────────────────────────────────────────────────────────────┐
│ ← Back to KB       Edit Article                 [Save ▼]   │
├────────────────────────────────────────────────────────────┤
│                                                              │
│ Title *                                                      │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ How to submit an assignment?                         │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ Category *          Language *         Status                │
│ [Academic ▼]        [English ▼]       [Published ▼]         │
│                                                              │
│ Tags (comma-separated)                                       │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ assignment, submission, deadline, upload             │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ Content *                                                    │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ [B][I][U] [H1][H2] [•][1.] [🔗][📷] [</>]          │   │
│ ├──────────────────────────────────────────────────────┤   │
│ │                                                      │   │
│ │ ## Steps to Submit Assignment                        │   │
│ │                                                      │   │
│ │ 1. Go to the Assignments section                     │   │
│ │ 2. Select the assignment you want to submit          │   │
│ │ 3. Click "Submit" button                             │   │
│ │ 4. Upload your files (PDF, DOC, ZIP supported)       │   │
│ │ 5. Add optional remarks                              │   │
│ │ 6. Click "Submit Assignment"                         │   │
│ │                                                      │   │
│ │ **Note:** Ensure files are under 10MB size limit.    │   │
│ │                                                      │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
│ [Preview] [Save Draft] [Publish] [Cancel]                   │
│                                                              │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ ⚙️ Advanced Settings                                 │   │
│ │ • Embedding Status: ✅ Generated (Dec 14, 2024)     │   │
│ │ • Last Updated: Dec 14, 2024 by Admin               │   │
│ │ • Views: 234 | Avg. Confidence: 92%                  │   │
│ │ [Regenerate Embedding] [View Analytics]              │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                              │
└────────────────────────────────────────────────────────────┘
```

**Elements:**
- **Header:**
  - Back button
  - Page title
  - Save dropdown (Draft/Publish/Schedule)

- **Form Fields:**
  - Title input (required)
  - Category dropdown
  - Language selector
  - Status selector
  - Tags input (autocomplete)

- **Rich Text Editor:**
  - Formatting toolbar (bold, italic, headers, lists, links, images, code)
  - Live preview option
  - Markdown support
  - Syntax highlighting for code blocks

- **Action Buttons:**
  - Preview (opens modal)
  - Save Draft
  - Publish
  - Cancel

- **Advanced Settings Panel:**
  - Embedding status
  - Metadata
  - Analytics preview
  - Regenerate embedding button

**Interactions:**
- Auto-save drafts every 30 seconds
- Preview in chatbot interface
- Duplicate article
- Version history
- A/B testing different versions

---

## Design Patterns & Conventions

### Navigation
- **Mobile:** Bottom navigation (5 primary items) + hamburger menu for secondary
- **Web:** Left sidebar navigation with expandable sections
- **Breadcrumbs:** Show current location in web admin

### Loading States
- Skeleton screens for content loading
- Shimmer effect on placeholders
- Progress indicators for long operations
- Optimistic UI updates where appropriate

### Empty States
- Friendly illustrations
- Clear message ("No assignments yet")
- Call-to-action button
- Help text or tutorial link

### Error States
- Clear error messages
- Suggested actions
- Retry button
- Support contact link

### Success Feedback
- Toast notifications (bottom on mobile, top-right on web)
- Checkmark animations
- Haptic feedback (mobile)
- Auto-dismiss after 3 seconds (with option to dismiss)

### Forms
- Clear labels above fields
- Inline validation
- Error messages below fields
- Required field indicators (*)
- Help text for complex fields
- Progressive disclosure for advanced options

### Tables (Web)
- Sortable columns
- Row selection (checkboxes)
- Bulk actions toolbar
- Responsive (collapse to cards on mobile)
- Pagination or infinite scroll
- Export functionality

### Cards
- Consistent padding (16px)
- Subtle shadow (elevation)
- Rounded corners (8px)
- Hover effects (web)
- Swipe actions (mobile)

### Colors
- Semantic colors:
  - Success: Green (#4CAF50)
  - Warning: Yellow/Orange (#FF9800)
  - Error: Red (#F44336)
  - Info: Blue (#2196F3)
- Consistent status indicators across app

### Accessibility
- WCAG 2.1 AA compliance
- Minimum contrast ratio 4.5:1
- Keyboard navigation support
- Screen reader optimized
- Focus indicators
- Alt text for images
- ARIA labels

---

## Responsive Breakpoints

### Mobile (Flutter)
- Phone: 360-414px width
- Tablet: 768-1024px width (2-column layouts)

### Web (React)
- Mobile: < 768px (stacked layouts)
- Tablet: 768-1024px (sidebar collapse)
- Desktop: > 1024px (full sidebar)
- Large Desktop: > 1440px (wider content area)

---

## Animation Guidelines

### Transitions
- Duration: 200-300ms
- Easing: ease-in-out
- Consistent across similar actions

### Micro-interactions
- Button press (scale down slightly)
- Card hover (subtle lift)
- Input focus (border color change)
- Loading spinner (smooth rotation)
- Pull-to-refresh (elastic effect)

### Page Transitions (Mobile)
- Push: Slide from right
- Pop: Slide to right
- Modal: Fade in with scale up
- Bottom sheet: Slide from bottom

---

## Conclusion

These wireframe descriptions provide a comprehensive blueprint for implementing the Brahma Valley user interfaces. The designs prioritize:

1. **User Experience:** Intuitive navigation, clear information hierarchy
2. **Consistency:** Unified design language across platforms
3. **Accessibility:** Inclusive design for all users
4. **Performance:** Optimized interactions and loading
5. **Branding:** Strong visual identity with Brahma Valley colors and style

Next steps involve creating high-fidelity mockups in Figma/Sketch and implementing these designs using Flutter for mobile and React for web admin console.
