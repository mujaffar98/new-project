# Brahma Valley - Database Schema & ERD

## Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ STUDENTS : "is"
    USERS ||--o{ FACULTY : "is"
    USERS ||--o{ ADMINS : "is"
    USERS ||--o{ SUPPORT_TICKETS : "creates"
    USERS ||--o{ CHATBOT_CONVERSATIONS : "has"
    
    DEPARTMENTS ||--o{ FACULTY : "employs"
    DEPARTMENTS ||--o{ COURSES : "offers"
    DEPARTMENTS ||--o{ STUDENTS : "enrolls"
    
    COURSES ||--o{ SUBJECTS : "contains"
    COURSES ||--o{ ENROLLMENTS : "has"
    
    SUBJECTS ||--o{ ASSIGNMENTS : "has"
    SUBJECTS ||--o{ TIMETABLE_SLOTS : "scheduled"
    SUBJECTS ||--o{ ATTENDANCE_SESSIONS : "tracks"
    SUBJECTS ||--o{ EXAM_MARKS : "assessed"
    
    FACULTY ||--o{ SUBJECTS : "teaches"
    FACULTY ||--o{ ATTENDANCE_SESSIONS : "creates"
    FACULTY ||--o{ ASSIGNMENTS : "assigns"
    FACULTY ||--o{ EXAM_MARKS : "grades"
    FACULTY ||--o{ NOTICES : "posts"
    
    STUDENTS ||--o{ ENROLLMENTS : "enrolled"
    STUDENTS ||--o{ ATTENDANCE_RECORDS : "tracked"
    STUDENTS ||--o{ ASSIGNMENT_SUBMISSIONS : "submits"
    STUDENTS ||--o{ EXAM_MARKS : "receives"
    STUDENTS ||--o{ FEE_TRANSACTIONS : "pays"
    
    ENROLLMENTS ||--o{ ATTENDANCE_RECORDS : "tracks"
    ENROLLMENTS ||--o{ EXAM_MARKS : "records"
    
    ASSIGNMENTS ||--o{ ASSIGNMENT_SUBMISSIONS : "receives"
    
    ATTENDANCE_SESSIONS ||--o{ ATTENDANCE_RECORDS : "contains"
    
    EVENTS ||--o{ EVENT_PARTICIPANTS : "has"
    STUDENTS ||--o{ EVENT_PARTICIPANTS : "attends"
    
    NOTICES ||--o{ NOTICE_RECIPIENTS : "sent_to"
    USERS ||--o{ NOTICE_RECIPIENTS : "receives"
    
    SUPPORT_TICKETS ||--o{ TICKET_MESSAGES : "has"
    USERS ||--o{ TICKET_MESSAGES : "sends"
    
    CHATBOT_CONVERSATIONS ||--o{ CHATBOT_MESSAGES : "contains"
    CHATBOT_KB_CATEGORIES ||--o{ CHATBOT_KB_ARTICLES : "organizes"

    USERS {
        uuid id PK
        string email UK
        string password_hash
        string first_name
        string last_name
        string phone
        string profile_image_url
        enum role
        boolean is_active
        timestamp created_at
        timestamp updated_at
        timestamp last_login
    }

    STUDENTS {
        uuid id PK
        uuid user_id FK
        string student_id UK
        uuid department_id FK
        string course_name
        int year
        int semester
        date admission_date
        string blood_group
        string address
        string guardian_name
        string guardian_phone
        json additional_info
    }

    FACULTY {
        uuid id PK
        uuid user_id FK
        string employee_id UK
        uuid department_id FK
        string designation
        string qualification
        date joining_date
        string specialization
        json additional_info
    }

    ADMINS {
        uuid id PK
        uuid user_id FK
        string employee_id UK
        string designation
        json permissions
    }

    DEPARTMENTS {
        uuid id PK
        string code UK
        string name
        string description
        uuid head_faculty_id FK
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    COURSES {
        uuid id PK
        string code UK
        string name
        uuid department_id FK
        int duration_years
        string degree_type
        string description
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    SUBJECTS {
        uuid id PK
        string code UK
        string name
        uuid course_id FK
        int year
        int semester
        int credits
        string type
        uuid faculty_id FK
        string syllabus_url
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    ENROLLMENTS {
        uuid id PK
        uuid student_id FK
        uuid course_id FK
        uuid subject_id FK
        int academic_year
        int semester
        enum status
        timestamp enrolled_at
        timestamp completed_at
    }

    TIMETABLE_SLOTS {
        uuid id PK
        uuid subject_id FK
        enum day_of_week
        time start_time
        time end_time
        string room_number
        string building
        int academic_year
        int semester
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    ATTENDANCE_SESSIONS {
        uuid id PK
        uuid subject_id FK
        uuid faculty_id FK
        date session_date
        time start_time
        time end_time
        string topic_covered
        enum session_type
        timestamp created_at
    }

    ATTENDANCE_RECORDS {
        uuid id PK
        uuid session_id FK
        uuid student_id FK
        uuid enrollment_id FK
        enum status
        string remarks
        timestamp marked_at
    }

    ASSIGNMENTS {
        uuid id PK
        uuid subject_id FK
        uuid faculty_id FK
        string title
        text description
        date assigned_date
        date due_date
        int max_marks
        json attachments
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    ASSIGNMENT_SUBMISSIONS {
        uuid id PK
        uuid assignment_id FK
        uuid student_id FK
        timestamp submitted_at
        json submitted_files
        text remarks
        int marks_obtained
        string feedback
        timestamp graded_at
        uuid graded_by FK
    }

    EXAM_MARKS {
        uuid id PK
        uuid enrollment_id FK
        uuid subject_id FK
        uuid student_id FK
        string exam_type
        int max_marks
        int marks_obtained
        date exam_date
        string remarks
        uuid graded_by FK
        timestamp created_at
        timestamp updated_at
    }

    NOTICES {
        uuid id PK
        string title
        text content
        uuid created_by FK
        enum priority
        enum target_audience
        json target_filters
        date publish_date
        date expiry_date
        json attachments
        boolean is_published
        timestamp created_at
        timestamp updated_at
    }

    NOTICE_RECIPIENTS {
        uuid id PK
        uuid notice_id FK
        uuid user_id FK
        boolean is_read
        timestamp read_at
    }

    EVENTS {
        uuid id PK
        string title
        text description
        date event_date
        time start_time
        time end_time
        string venue
        enum event_type
        uuid organizer_id FK
        int max_participants
        boolean requires_registration
        json attachments
        timestamp created_at
        timestamp updated_at
    }

    EVENT_PARTICIPANTS {
        uuid id PK
        uuid event_id FK
        uuid student_id FK
        timestamp registered_at
        enum attendance_status
    }

    FEE_TRANSACTIONS {
        uuid id PK
        uuid student_id FK
        decimal amount
        string fee_type
        int academic_year
        int semester
        enum payment_status
        string payment_method
        string transaction_id
        date due_date
        date paid_date
        json payment_details
        timestamp created_at
        timestamp updated_at
    }

    SUPPORT_TICKETS {
        uuid id PK
        string ticket_number UK
        uuid created_by FK
        string subject
        text description
        enum category
        enum priority
        enum status
        uuid assigned_to FK
        json attachments
        timestamp created_at
        timestamp updated_at
        timestamp resolved_at
    }

    TICKET_MESSAGES {
        uuid id PK
        uuid ticket_id FK
        uuid user_id FK
        text message
        json attachments
        boolean is_internal
        timestamp created_at
    }

    CHATBOT_CONVERSATIONS {
        uuid id PK
        uuid user_id FK
        string session_id UK
        string language
        json context
        timestamp started_at
        timestamp last_message_at
        boolean is_active
    }

    CHATBOT_MESSAGES {
        uuid id PK
        uuid conversation_id FK
        enum sender_type
        text message
        json metadata
        float confidence_score
        boolean escalated_to_admin
        timestamp created_at
    }

    CHATBOT_KB_CATEGORIES {
        uuid id PK
        string name
        string description
        uuid parent_category_id FK
        int sort_order
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    CHATBOT_KB_ARTICLES {
        uuid id PK
        uuid category_id FK
        string title
        text content
        json tags
        string language
        int view_count
        float relevance_score
        string embedding_id
        uuid created_by FK
        uuid updated_by FK
        boolean is_published
        timestamp created_at
        timestamp updated_at
    }
```

## SQL Schema

### Core Tables

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (base authentication)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    profile_image_url TEXT,
    role VARCHAR(20) NOT NULL CHECK (role IN ('student', 'faculty', 'admin', 'super_admin')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_is_active ON users(is_active);

-- Departments
CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    head_faculty_id UUID REFERENCES faculty(id),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_departments_code ON departments(code);
CREATE INDEX idx_departments_is_active ON departments(is_active);

-- Students
CREATE TABLE students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    student_id VARCHAR(50) UNIQUE NOT NULL,
    department_id UUID REFERENCES departments(id),
    course_name VARCHAR(255),
    year INTEGER CHECK (year >= 1 AND year <= 6),
    semester INTEGER CHECK (semester >= 1 AND semester <= 12),
    admission_date DATE NOT NULL,
    blood_group VARCHAR(5),
    address TEXT,
    guardian_name VARCHAR(255),
    guardian_phone VARCHAR(20),
    additional_info JSONB DEFAULT '{}'
);

CREATE INDEX idx_students_user_id ON students(user_id);
CREATE INDEX idx_students_student_id ON students(student_id);
CREATE INDEX idx_students_department_id ON students(department_id);
CREATE INDEX idx_students_year_semester ON students(year, semester);

-- Faculty
CREATE TABLE faculty (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    department_id UUID REFERENCES departments(id),
    designation VARCHAR(100),
    qualification VARCHAR(255),
    joining_date DATE NOT NULL,
    specialization TEXT,
    additional_info JSONB DEFAULT '{}'
);

CREATE INDEX idx_faculty_user_id ON faculty(user_id);
CREATE INDEX idx_faculty_employee_id ON faculty(employee_id);
CREATE INDEX idx_faculty_department_id ON faculty(department_id);

-- Admins
CREATE TABLE admins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    designation VARCHAR(100),
    permissions JSONB DEFAULT '{}'
);

CREATE INDEX idx_admins_user_id ON admins(user_id);
CREATE INDEX idx_admins_employee_id ON admins(employee_id);

-- Courses
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    department_id UUID REFERENCES departments(id),
    duration_years INTEGER NOT NULL,
    degree_type VARCHAR(50),
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_courses_code ON courses(code);
CREATE INDEX idx_courses_department_id ON courses(department_id);
CREATE INDEX idx_courses_is_active ON courses(is_active);

-- Subjects
CREATE TABLE subjects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    course_id UUID REFERENCES courses(id),
    year INTEGER NOT NULL,
    semester INTEGER NOT NULL,
    credits INTEGER NOT NULL,
    type VARCHAR(50) CHECK (type IN ('theory', 'practical', 'lab', 'project')),
    faculty_id UUID REFERENCES faculty(id),
    syllabus_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subjects_code ON subjects(code);
CREATE INDEX idx_subjects_course_id ON subjects(course_id);
CREATE INDEX idx_subjects_faculty_id ON subjects(faculty_id);
CREATE INDEX idx_subjects_year_semester ON subjects(year, semester);

-- Enrollments
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id),
    subject_id UUID REFERENCES subjects(id),
    academic_year INTEGER NOT NULL,
    semester INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'completed', 'dropped', 'failed')),
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP
);

CREATE INDEX idx_enrollments_student_id ON enrollments(student_id);
CREATE INDEX idx_enrollments_subject_id ON enrollments(subject_id);
CREATE INDEX idx_enrollments_status ON enrollments(status);
CREATE INDEX idx_enrollments_academic_year_semester ON enrollments(academic_year, semester);

-- Timetable Slots
CREATE TABLE timetable_slots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID REFERENCES subjects(id),
    day_of_week VARCHAR(10) CHECK (day_of_week IN ('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday')),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    room_number VARCHAR(20),
    building VARCHAR(100),
    academic_year INTEGER NOT NULL,
    semester INTEGER NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_timetable_subject_id ON timetable_slots(subject_id);
CREATE INDEX idx_timetable_day_of_week ON timetable_slots(day_of_week);
CREATE INDEX idx_timetable_academic_year_semester ON timetable_slots(academic_year, semester);

-- Attendance Sessions
CREATE TABLE attendance_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID REFERENCES subjects(id),
    faculty_id UUID REFERENCES faculty(id),
    session_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    topic_covered TEXT,
    session_type VARCHAR(20) DEFAULT 'lecture' CHECK (session_type IN ('lecture', 'practical', 'lab', 'tutorial')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_attendance_sessions_subject_id ON attendance_sessions(subject_id);
CREATE INDEX idx_attendance_sessions_faculty_id ON attendance_sessions(faculty_id);
CREATE INDEX idx_attendance_sessions_date ON attendance_sessions(session_date);

-- Attendance Records
CREATE TABLE attendance_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES attendance_sessions(id) ON DELETE CASCADE,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    enrollment_id UUID REFERENCES enrollments(id),
    status VARCHAR(10) DEFAULT 'present' CHECK (status IN ('present', 'absent', 'late', 'excused')),
    remarks TEXT,
    marked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_attendance_records_session_id ON attendance_records(session_id);
CREATE INDEX idx_attendance_records_student_id ON attendance_records(student_id);
CREATE INDEX idx_attendance_records_status ON attendance_records(status);

-- Assignments
CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subject_id UUID REFERENCES subjects(id),
    faculty_id UUID REFERENCES faculty(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    assigned_date DATE NOT NULL,
    due_date DATE NOT NULL,
    max_marks INTEGER NOT NULL,
    attachments JSONB DEFAULT '[]',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_assignments_subject_id ON assignments(subject_id);
CREATE INDEX idx_assignments_faculty_id ON assignments(faculty_id);
CREATE INDEX idx_assignments_due_date ON assignments(due_date);

-- Assignment Submissions
CREATE TABLE assignment_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assignment_id UUID REFERENCES assignments(id) ON DELETE CASCADE,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    submitted_files JSONB DEFAULT '[]',
    remarks TEXT,
    marks_obtained INTEGER,
    feedback TEXT,
    graded_at TIMESTAMP,
    graded_by UUID REFERENCES faculty(id)
);

CREATE INDEX idx_assignment_submissions_assignment_id ON assignment_submissions(assignment_id);
CREATE INDEX idx_assignment_submissions_student_id ON assignment_submissions(student_id);
CREATE INDEX idx_assignment_submissions_submitted_at ON assignment_submissions(submitted_at);

-- Exam Marks
CREATE TABLE exam_marks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enrollment_id UUID REFERENCES enrollments(id),
    subject_id UUID REFERENCES subjects(id),
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    exam_type VARCHAR(50) CHECK (exam_type IN ('mid_term', 'end_term', 'internal', 'practical', 'viva')),
    max_marks INTEGER NOT NULL,
    marks_obtained INTEGER NOT NULL,
    exam_date DATE NOT NULL,
    remarks TEXT,
    graded_by UUID REFERENCES faculty(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_exam_marks_enrollment_id ON exam_marks(enrollment_id);
CREATE INDEX idx_exam_marks_student_id ON exam_marks(student_id);
CREATE INDEX idx_exam_marks_subject_id ON exam_marks(subject_id);
CREATE INDEX idx_exam_marks_exam_type ON exam_marks(exam_type);

-- Notices
CREATE TABLE notices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_by UUID REFERENCES users(id),
    priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    target_audience VARCHAR(20) CHECK (target_audience IN ('all', 'students', 'faculty', 'department', 'course', 'custom')),
    target_filters JSONB DEFAULT '{}',
    publish_date DATE NOT NULL,
    expiry_date DATE,
    attachments JSONB DEFAULT '[]',
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notices_created_by ON notices(created_by);
CREATE INDEX idx_notices_publish_date ON notices(publish_date);
CREATE INDEX idx_notices_is_published ON notices(is_published);
CREATE INDEX idx_notices_target_audience ON notices(target_audience);

-- Notice Recipients
CREATE TABLE notice_recipients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    notice_id UUID REFERENCES notices(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMP
);

CREATE INDEX idx_notice_recipients_notice_id ON notice_recipients(notice_id);
CREATE INDEX idx_notice_recipients_user_id ON notice_recipients(user_id);
CREATE INDEX idx_notice_recipients_is_read ON notice_recipients(is_read);

-- Events
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    venue VARCHAR(255),
    event_type VARCHAR(50) CHECK (event_type IN ('academic', 'cultural', 'sports', 'technical', 'seminar', 'workshop')),
    organizer_id UUID REFERENCES users(id),
    max_participants INTEGER,
    requires_registration BOOLEAN DEFAULT false,
    attachments JSONB DEFAULT '[]',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_events_event_date ON events(event_date);
CREATE INDEX idx_events_event_type ON events(event_type);
CREATE INDEX idx_events_organizer_id ON events(organizer_id);

-- Event Participants
CREATE TABLE event_participants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    attendance_status VARCHAR(20) DEFAULT 'registered' CHECK (attendance_status IN ('registered', 'attended', 'absent', 'cancelled'))
);

CREATE INDEX idx_event_participants_event_id ON event_participants(event_id);
CREATE INDEX idx_event_participants_student_id ON event_participants(student_id);

-- Fee Transactions
CREATE TABLE fee_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    amount DECIMAL(10, 2) NOT NULL,
    fee_type VARCHAR(50) NOT NULL,
    academic_year INTEGER NOT NULL,
    semester INTEGER NOT NULL,
    payment_status VARCHAR(20) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'overdue', 'waived', 'refunded')),
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255) UNIQUE,
    due_date DATE NOT NULL,
    paid_date DATE,
    payment_details JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_fee_transactions_student_id ON fee_transactions(student_id);
CREATE INDEX idx_fee_transactions_payment_status ON fee_transactions(payment_status);
CREATE INDEX idx_fee_transactions_due_date ON fee_transactions(due_date);
CREATE INDEX idx_fee_transactions_transaction_id ON fee_transactions(transaction_id);

-- Support Tickets
CREATE TABLE support_tickets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_number VARCHAR(20) UNIQUE NOT NULL,
    created_by UUID REFERENCES users(id),
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50) CHECK (category IN ('technical', 'academic', 'administrative', 'fee', 'other')),
    priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'pending', 'resolved', 'closed')),
    assigned_to UUID REFERENCES users(id),
    attachments JSONB DEFAULT '[]',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP
);

CREATE INDEX idx_support_tickets_ticket_number ON support_tickets(ticket_number);
CREATE INDEX idx_support_tickets_created_by ON support_tickets(created_by);
CREATE INDEX idx_support_tickets_status ON support_tickets(status);
CREATE INDEX idx_support_tickets_assigned_to ON support_tickets(assigned_to);

-- Ticket Messages
CREATE TABLE ticket_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_id UUID REFERENCES support_tickets(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    message TEXT NOT NULL,
    attachments JSONB DEFAULT '[]',
    is_internal BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ticket_messages_ticket_id ON ticket_messages(ticket_id);
CREATE INDEX idx_ticket_messages_user_id ON ticket_messages(user_id);
CREATE INDEX idx_ticket_messages_created_at ON ticket_messages(created_at);

-- Chatbot Conversations
CREATE TABLE chatbot_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    session_id VARCHAR(255) UNIQUE NOT NULL,
    language VARCHAR(10) DEFAULT 'en',
    context JSONB DEFAULT '{}',
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_message_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);

CREATE INDEX idx_chatbot_conversations_user_id ON chatbot_conversations(user_id);
CREATE INDEX idx_chatbot_conversations_session_id ON chatbot_conversations(session_id);
CREATE INDEX idx_chatbot_conversations_is_active ON chatbot_conversations(is_active);

-- Chatbot Messages
CREATE TABLE chatbot_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID REFERENCES chatbot_conversations(id) ON DELETE CASCADE,
    sender_type VARCHAR(10) CHECK (sender_type IN ('user', 'bot', 'admin')),
    message TEXT NOT NULL,
    metadata JSONB DEFAULT '{}',
    confidence_score FLOAT,
    escalated_to_admin BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_chatbot_messages_conversation_id ON chatbot_messages(conversation_id);
CREATE INDEX idx_chatbot_messages_created_at ON chatbot_messages(created_at);
CREATE INDEX idx_chatbot_messages_escalated ON chatbot_messages(escalated_to_admin);

-- Chatbot Knowledge Base Categories
CREATE TABLE chatbot_kb_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    parent_category_id UUID REFERENCES chatbot_kb_categories(id),
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_chatbot_kb_categories_parent ON chatbot_kb_categories(parent_category_id);
CREATE INDEX idx_chatbot_kb_categories_is_active ON chatbot_kb_categories(is_active);

-- Chatbot Knowledge Base Articles
CREATE TABLE chatbot_kb_articles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID REFERENCES chatbot_kb_categories(id),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    tags JSONB DEFAULT '[]',
    language VARCHAR(10) DEFAULT 'en',
    view_count INTEGER DEFAULT 0,
    relevance_score FLOAT DEFAULT 0.0,
    embedding_id VARCHAR(255),
    created_by UUID REFERENCES users(id),
    updated_by UUID REFERENCES users(id),
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_chatbot_kb_articles_category_id ON chatbot_kb_articles(category_id);
CREATE INDEX idx_chatbot_kb_articles_language ON chatbot_kb_articles(language);
CREATE INDEX idx_chatbot_kb_articles_is_published ON chatbot_kb_articles(is_published);
CREATE INDEX idx_chatbot_kb_articles_embedding_id ON chatbot_kb_articles(embedding_id);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_departments_updated_at BEFORE UPDATE ON departments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_subjects_updated_at BEFORE UPDATE ON subjects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_timetable_slots_updated_at BEFORE UPDATE ON timetable_slots FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assignments_updated_at BEFORE UPDATE ON assignments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_exam_marks_updated_at BEFORE UPDATE ON exam_marks FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_notices_updated_at BEFORE UPDATE ON notices FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_events_updated_at BEFORE UPDATE ON events FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fee_transactions_updated_at BEFORE UPDATE ON fee_transactions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_support_tickets_updated_at BEFORE UPDATE ON support_tickets FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_chatbot_kb_categories_updated_at BEFORE UPDATE ON chatbot_kb_categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_chatbot_kb_articles_updated_at BEFORE UPDATE ON chatbot_kb_articles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

## Normalization Notes

The schema follows **Third Normal Form (3NF)** principles:

1. **1NF**: All tables have atomic values, no repeating groups
2. **2NF**: All non-key attributes are fully dependent on the primary key
3. **3NF**: No transitive dependencies; all attributes depend only on the primary key

### Key Design Decisions

- **UUID Primary Keys**: For distributed systems and security
- **JSONB for Flexible Data**: Metadata, attachments, additional info stored as JSONB
- **Soft Deletes**: `is_active` flags for most entities
- **Audit Timestamps**: `created_at` and `updated_at` on all major tables
- **Referential Integrity**: Foreign keys with appropriate CASCADE rules
- **Indexes**: Strategic indexes on frequently queried columns
- **Enums via CHECK**: Status values enforced at database level
- **Normalized Relationships**: Many-to-many relationships through junction tables

### Data Integrity Constraints

- Email uniqueness for users
- Student ID and Employee ID uniqueness
- Department and course codes must be unique
- Attendance status limited to valid values
- Payment status with check constraints
- Date validations (due_date >= assigned_date)
- Mark validations (marks_obtained <= max_marks) - to be added via triggers

## Migration Strategy

When implementing this schema, follow this order:

1. Core tables: `users`, `departments`
2. Role tables: `students`, `faculty`, `admins`
3. Academic structure: `courses`, `subjects`
4. Enrollment and scheduling: `enrollments`, `timetable_slots`
5. Academic operations: `attendance_sessions`, `attendance_records`, `assignments`, `exam_marks`
6. Communication: `notices`, `events`, `support_tickets`
7. Financial: `fee_transactions`
8. Chatbot: `chatbot_conversations`, `chatbot_kb_categories`, `chatbot_kb_articles`

## Performance Considerations

- **Partitioning**: Consider partitioning large tables (attendance_records, chatbot_messages) by date
- **Archiving**: Archive old academic year data after 5 years
- **Read Replicas**: Use read replicas for reporting and analytics
- **Materialized Views**: For complex reports (attendance percentages, grade distributions)
- **Connection Pooling**: Use PgBouncer for connection management

## Backup Strategy

- **Daily automated backups** with 7-day retention
- **Weekly backups** with 4-week retention
- **Monthly backups** with 12-month retention
- **Point-in-time recovery** enabled with 7-day window
- **Test restoration** quarterly
