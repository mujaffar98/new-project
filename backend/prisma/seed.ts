import { PrismaClient, UserRole, Gender, NoticeType, EventType, AssignmentType, FeeType, PaymentStatus, AttendanceStatus, TicketStatus, TicketPriority } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create Admin User
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@university.edu' },
    update: {},
    create: {
      email: 'admin@university.edu',
      password: adminPassword,
      firstName: 'System',
      lastName: 'Administrator',
      role: UserRole.ADMIN,
      isActive: true,
      isEmailVerified: true,
    },
  });
  console.log('✅ Created admin user:', admin.email);

  // Create Faculty Users
  const facultyPassword = await bcrypt.hash('faculty123', 12);
  const faculty1 = await prisma.user.upsert({
    where: { email: 'john.smith@university.edu' },
    update: {},
    create: {
      email: 'john.smith@university.edu',
      password: facultyPassword,
      firstName: 'John',
      lastName: 'Smith',
      role: UserRole.FACULTY,
      isActive: true,
      isEmailVerified: true,
      facultyId: 'FAC001',
      employeeId: 'EMP001',
      qualifications: 'PhD in Computer Science',
      specialization: 'Machine Learning',
      officeLocation: 'Room 101, CS Building',
    },
  });

  const faculty2 = await prisma.user.upsert({
    where: { email: 'sarah.johnson@university.edu' },
    update: {},
    create: {
      email: 'sarah.johnson@university.edu',
      password: facultyPassword,
      firstName: 'Sarah',
      lastName: 'Johnson',
      role: UserRole.FACULTY,
      isActive: true,
      isEmailVerified: true,
      facultyId: 'FAC002',
      employeeId: 'EMP002',
      qualifications: 'PhD in Mathematics',
      specialization: 'Algebra and Number Theory',
      officeLocation: 'Room 205, Math Building',
    },
  });
  console.log('✅ Created faculty users');

  // Create Departments
  const csDepartment = await prisma.department.upsert({
    where: { code: 'CS' },
    update: {},
    create: {
      name: 'Computer Science',
      code: 'CS',
      description: 'Computer Science and Engineering Department',
      headOfDepartmentId: faculty1.id,
    },
  });

  const mathDepartment = await prisma.department.upsert({
    where: { code: 'MATH' },
    update: {},
    create: {
      name: 'Mathematics',
      code: 'MATH',
      description: 'Department of Mathematics',
      headOfDepartmentId: faculty2.id,
    },
  });
  console.log('✅ Created departments');

  // Create Subjects
  const cs101 = await prisma.subject.create({
    data: {
      name: 'Introduction to Programming',
      code: 'CS101',
      description: 'Fundamentals of programming using Python',
      credits: 3,
      departmentId: csDepartment.id,
      semester: 1,
      year: 1,
    },
  });

  const cs201 = await prisma.subject.create({
    data: {
      name: 'Data Structures',
      code: 'CS201',
      description: 'Study of fundamental data structures',
      credits: 4,
      departmentId: csDepartment.id,
      semester: 3,
      year: 2,
    },
  });

  const math101 = await prisma.subject.create({
    data: {
      name: 'Calculus I',
      code: 'MATH101',
      description: 'Differential and integral calculus',
      credits: 4,
      departmentId: mathDepartment.id,
      semester: 1,
      year: 1,
    },
  });
  console.log('✅ Created subjects');

  // Create Courses
  const course1 = await prisma.course.create({
    data: {
      name: 'Computer Science Freshman',
      code: 'CS-FRESH',
      description: 'Freshman year computer science program',
      departmentId: csDepartment.id,
      capacity: 30,
    },
  });

  const course2 = await prisma.course.create({
    data: {
      name: 'Mathematics Major',
      code: 'MATH-MAJOR',
      description: 'Mathematics major program',
      departmentId: mathDepartment.id,
      capacity: 25,
    },
  });
  console.log('✅ Created courses');

  // Create Student Users
  const studentPassword = await bcrypt.hash('student123', 12);
  const students = [];

  for (let i = 1; i <= 10; i++) {
    const student = await prisma.user.upsert({
      where: { email: `student${i}@university.edu` },
      update: {},
      create: {
        email: `student${i}@university.edu`,
        password: studentPassword,
        firstName: `Student`,
        lastName: `${i}`,
        role: UserRole.STUDENT,
        isActive: true,
        isEmailVerified: true,
        studentId: `STU${i.toString().padStart(3, '0')}`,
        enrollmentDate: new Date('2023-09-01'),
        currentYear: i <= 5 ? 1 : 2,
        currentSemester: i <= 3 ? 1 : 2,
        guardianPhone: '+1234567890',
        bloodGroup: 'A+',
      },
    });
    students.push(student);
  }
  console.log('✅ Created student users');

  // Enroll students in courses
  for (let i = 0; i < 5; i++) {
    await prisma.enrollment.create({
      data: {
        studentId: students[i].id,
        courseId: course1.id,
      },
    });
  }

  for (let i = 5; i < 8; i++) {
    await prisma.enrollment.create({
      data: {
        studentId: students[i].id,
        courseId: course2.id,
      },
    });
  }
  console.log('✅ Enrolled students in courses');

  // Create Timetables
  const dayOfWeek = new Date().getDay(); // Current day of week
  await prisma.timetable.create({
    data: {
      courseId: course1.id,
      subjectId: cs101.id,
      dayOfWeek,
      startTime: new Date(`${new Date().toISOString().split('T')[0]}T09:00:00.000Z`),
      endTime: new Date(`${new Date().toISOString().split('T')[0]}T10:30:00.000Z`),
      room: 'CS-101',
      building: 'Computer Science Building',
    },
  });
  console.log('✅ Created timetable entries');

  // Create Assignments
  const assignment1 = await prisma.assignment.create({
    data: {
      title: 'Programming Assignment 1',
      description: 'Implement basic algorithms in Python',
      type: AssignmentType.HOMEWORK,
      subjectId: cs101.id,
      courseId: course1.id,
      createdById: faculty1.id,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      maxMarks: 100,
      isPublished: true,
    },
  });
  console.log('✅ Created assignments');

  // Create Notices
  await prisma.notice.create({
    data: {
      title: 'Welcome to the New Semester',
      content: 'Welcome all students to the new semester. Please check your course schedules.',
      type: NoticeType.GENERAL,
      priority: 3,
      isPublished: true,
      publishedAt: new Date(),
      createdById: admin.id,
      courseId: course1.id,
    },
  });
  console.log('✅ Created notices');

  // Create Events
  await prisma.event.create({
    data: {
      title: 'Tech Conference 2024',
      description: 'Annual technology conference featuring industry speakers',
      type: EventType.ACADEMIC,
      startDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      endDate: new Date(Date.now() + 32 * 24 * 60 * 60 * 1000), // 32 days from now
      location: 'Main Auditorium',
      isPublic: true,
      isPublished: true,
      createdById: faculty1.id,
      courseId: course1.id,
    },
  });
  console.log('✅ Created events');

  // Create Fee Payments
  const currentDate = new Date();
  const academicYear = '2023-2024';
  
  for (let i = 0; i < 3; i++) {
    await prisma.feePayment.create({
      data: {
        studentId: students[i].id,
        type: FeeType.TUITION,
        amount: 5000.00,
        dueDate: new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 15),
        status: i === 0 ? PaymentStatus.PAID : PaymentStatus.PENDING,
        academicYear,
        semester: 1,
        paymentMethod: i === 0 ? 'Bank Transfer' : undefined,
        transactionId: i === 0 ? 'TXN001' : undefined,
      },
    });
  }
  console.log('✅ Created fee payments');

  // Create Support Tickets
  await prisma.supportTicket.create({
    data: {
      title: 'Login Issues',
      description: 'Unable to access the student portal',
      status: TicketStatus.OPEN,
      priority: TicketPriority.MEDIUM,
      category: 'Technical',
      createdById: students[0].id,
    },
  });
  console.log('✅ Created support tickets');

  // Create Notes
  await prisma.note.create({
    data: {
      title: 'Introduction to Variables',
      description: 'Understanding variables in programming',
      fileUrl: '/uploads/notes/cs101-variables.pdf',
      fileName: 'cs101-variables.pdf',
      fileSize: 1024000,
      mimeType: 'application/pdf',
      subjectId: cs101.id,
      uploadedById: faculty1.id,
      isPublic: true,
    },
  });
  console.log('✅ Created notes');

  console.log('🎉 Database seeding completed successfully!');
  console.log('\n📝 Test Credentials:');
  console.log('Admin: admin@university.edu / admin123');
  console.log('Faculty: john.smith@university.edu / faculty123');
  console.log('Student: student1@university.edu / student123');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
