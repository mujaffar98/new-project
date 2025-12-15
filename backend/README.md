# Student Management System Backend

A comprehensive REST API built with NestJS, TypeScript, Prisma, and PostgreSQL for managing student academic information, courses, attendance, marks, assignments, and more.

## Features

- **Authentication & Authorization**: JWT-based auth with refresh tokens, password hashing, and role-based access control (Student/Faculty/Admin)
- **User Management**: Complete user CRUD operations with profile management
- **Department & Course Management**: Academic structure management
- **Subject Management**: Course curriculum management
- **Attendance Tracking**: Mark and track student attendance
- **Assignment & Marks Management**: Create assignments and track student performance
- **Notice Board**: Faculty and admin can post notices
- **Event Management**: Academic and administrative events
- **Fee Management**: Track student fee payments
- **File Upload**: Support for PDF uploads (notes, syllabi)
- **Support Ticket System**: Student support and help desk
- **Audit Logging**: Track all system activities
- **API Documentation**: Comprehensive Swagger/OpenAPI documentation
- **Database Migrations**: Prisma ORM with PostgreSQL
- **Testing**: Unit and integration tests with Jest
- **Validation**: Input validation with class-validator and celebrate
- **Rate Limiting**: API rate limiting for security
- **Error Handling**: Global exception filters
- **Response Formatting**: Consistent API responses
- **Environment Management**: Configurable environment variables

## Tech Stack

- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with Passport.js
- **Validation**: class-validator, celebrate, Joi
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest with Supertest
- **Security**: Helmet, CORS, Rate Limiting
- **File Handling**: Multer for file uploads
- **Password Hashing**: bcrypt

## Prerequisites

- Node.js (v16 or higher)
- npm or pnpm or yarn
- PostgreSQL (v12 or higher)
- Git

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd student-management-backend
```

### 2. Install dependencies
```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Environment Setup

Copy the example environment file and configure your variables:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/student_management"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-in-production"
JWT_REFRESH_EXPIRES_IN="7d"

# Application Configuration
API_PORT=3000
API_PREFIX="/api/v1"
NODE_ENV="development"

# Rate Limiting
RATE_LIMIT_TTL=15
RATE_LIMIT_LIMIT=100

# File Upload Configuration
MAX_FILE_SIZE="10MB"
UPLOAD_PATH="uploads"

# AWS S3 Configuration (for production)
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="your-s3-bucket-name"

# OAuth Configuration (for future SSO)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
```

### 4. Database Setup

#### Install PostgreSQL
```bash
# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# macOS
brew install postgresql

# Windows
# Download from https://www.postgresql.org/download/windows/
```

#### Create Database
```sql
sudo -u postgres psql
CREATE DATABASE student_management;
CREATE USER student_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE student_management TO student_user;
\q
```

### 5. Prisma Setup

Generate Prisma client and run migrations:

```bash
# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run db:migrate

# (Optional) Seed the database with sample data
npm run db:seed
```

### 6. Start Development Server

```bash
npm run start:dev
```

The API will be available at `http://localhost:3000/api/v1`

## API Documentation

Once the server is running, visit `http://localhost:3000/api/v1/docs` to view the interactive Swagger documentation.

### API Base URL
```
http://localhost:3000/api/v1
```

## Available Scripts

### Development
```bash
npm run start:dev      # Start in development mode with hot reload
npm run start:debug    # Start in debug mode
npm run start:prod     # Start in production mode
```

### Building
```bash
npm run build         # Build the application
npm run format        # Format code with Prettier
npm run lint          # Lint code with ESLint
npm run lint:fix      # Fix linting issues
```

### Database
```bash
npm run db:migrate        # Run Prisma migrations
npm run db:migrate:prod   # Run migrations in production
npm run db:push          # Push schema changes to database
npm run db:seed          # Seed database with sample data
npm run db:studio        # Open Prisma Studio
npm run prisma:generate  # Generate Prisma client
```

### Testing
```bash
npm run test         # Run unit tests
npm run test:watch   # Run tests in watch mode
npm run test:cov     # Run tests with coverage
npm run test:debug   # Run tests in debug mode
npm run test:e2e     # Run end-to-end tests
```

## API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - User logout
- `POST /auth/change-password` - Change password
- `GET /auth/profile` - Get current user profile

### Users
- `GET /users` - Get all users (Admin/Faculty only)
- `GET /users/me` - Get current user profile
- `GET /users/:id` - Get user by ID
- `POST /users` - Create user (Admin only)
- `PATCH /users/:id` - Update user (Admin only)
- `DELETE /users/:id` - Delete user (Admin only)

### Departments
- `GET /departments` - Get all departments
- `GET /departments/:id` - Get department by ID
- `POST /departments` - Create department (Admin only)
- `PATCH /departments/:id` - Update department
- `DELETE /departments/:id` - Delete department (Admin only)

### Courses
- `GET /courses` - Get all courses
- `GET /courses/:id` - Get course by ID
- `GET /courses/:id/enrollments` - Get course enrollments
- `POST /courses` - Create course
- `PATCH /courses/:id` - Update course
- `POST /courses/:id/enroll/:studentId` - Enroll student
- `DELETE /courses/:id/enroll/:studentId` - Unenroll student
- `DELETE /courses/:id` - Delete course (Admin only)

### Subjects
- `GET /subjects` - Get all subjects
- `GET /subjects/:id` - Get subject by ID
- `POST /subjects` - Create subject
- `PATCH /subjects/:id` - Update subject
- `DELETE /subjects/:id` - Delete subject (Admin only)

### Attendance
- `POST /attendance` - Mark attendance
- `GET /attendance/:courseId/:studentId` - Get student attendance

### Marks
- `POST /marks` - Create mark entry
- `GET /marks/student/:studentId` - Get student marks

### Assignments
- `POST /assignments` - Create assignment
- `GET /assignments/course/:courseId` - Get course assignments

### Notices
- `GET /notices` - Get all notices
- `GET /notices/course/:courseId` - Get course notices
- `POST /notices` - Create notice

### Events
- `GET /events` - Get all events
- `GET /events/course/:courseId` - Get course events
- `POST /events` - Create event

### Fees
- `GET /fees/student/:studentId` - Get student fees
- `POST /fees` - Create fee entry

### Notes
- `GET /notes/subject/:subjectId` - Get subject notes
- `POST /notes` - Upload note

### Support Tickets
- `GET /support-tickets/user/:userId` - Get user tickets
- `POST /support-tickets` - Create support ticket

### Audit Logs
- `GET /audit-logs/user/:userId` - Get user audit logs
- `POST /audit-logs` - Create audit log entry

## Database Schema

The application uses a comprehensive database schema with the following main entities:

- **Users**: Students, faculty, and administrators
- **Departments**: Academic departments
- **Courses**: Individual courses within departments
- **Subjects**: Subjects offered in courses
- **Enrollments**: Student course enrollments
- **Timetable**: Class schedules
- **Attendance**: Student attendance records
- **Assignments**: Course assignments
- **Marks**: Student grades and marks
- **Notices**: System notices and announcements
- **Events**: Academic and administrative events
- **Fee Payments**: Student fee management
- **Notes**: Study materials and notes
- **Support Tickets**: Help desk tickets
- **Audit Logs**: System activity logging

## Authentication & Authorization

### JWT Tokens
- **Access Token**: Short-lived token (15 minutes by default)
- **Refresh Token**: Long-lived token (7 days by default)

### User Roles
- **STUDENT**: Can view their own data, submit assignments, view notices
- **FACULTY**: Can manage courses, mark attendance, upload grades, post notices
- **ADMIN**: Full system access, user management, system configuration

### Password Requirements
- Minimum 6 characters
- Uses bcrypt with 12 salt rounds for hashing

## File Upload

The system supports file uploads for:
- Profile images
- Study notes (PDFs)
- Assignments
- Syllabi

Files are stored locally in development and can be configured to use AWS S3 in production.

## Testing

### Test Data
After running `npm run db:seed`, you can use these test credentials:

**Admin User:**
- Email: `admin@university.edu`
- Password: `admin123`

**Faculty User:**
- Email: `john.smith@university.edu`
- Password: `faculty123`

**Student User:**
- Email: `student1@university.edu`
- Password: `student123`

### Running Tests
```bash
# Unit tests
npm run test

# Integration tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Deployment

### Environment Variables for Production
Update your production environment variables:

```env
NODE_ENV=production
DATABASE_URL="your-production-database-url"
JWT_SECRET="your-secure-production-jwt-secret"
JWT_REFRESH_SECRET="your-secure-production-refresh-secret"
API_PORT=3000
```

### Docker Deployment
```bash
# Build Docker image
docker build -t student-management-api .

# Run container
docker run -p 3000:3000 --env-file .env student-management-api
```

### PM2 Deployment
```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start dist/main.js --name student-management-api

# Save PM2 configuration
pm2 save
pm2 startup
```

## Security Considerations

1. **JWT Secrets**: Use strong, unique secrets for JWT tokens
2. **Database**: Use strong passwords and restrict database access
3. **Environment Variables**: Never commit `.env` files to version control
4. **Rate Limiting**: Configure appropriate rate limits for your use case
5. **HTTPS**: Use HTTPS in production
6. **File Uploads**: Validate and sanitize file uploads
7. **CORS**: Configure CORS appropriately for your frontend domain

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions, please create an issue in the GitHub repository.

## Changelog

### v1.0.0
- Initial release with full CRUD operations for all entities
- JWT authentication with refresh tokens
- Role-based access control
- File upload support
- Comprehensive API documentation
- Database seeding with sample data
- Unit and integration tests

---

**Built with ❤️ using NestJS, TypeScript, and PostgreSQL**
