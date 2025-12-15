# Brahma Valley Education Management System

[![CI/CD Pipeline](https://github.com/brahma-valley/brahma-valley/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/brahma-valley/brahma-valley/actions/workflows/ci-cd.yml)
[![License](https://img.shields.io/badge/license-Proprietary-red.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/brahma-valley/brahma-valley/releases)

> **Education Reimagined** - A modern, AI-powered education management system for students, faculty, and administrators.

---

## 🌟 Overview

Brahma Valley is a comprehensive cloud-native education management platform designed to streamline academic operations, enhance student-faculty communication, and provide intelligent assistance through AI-powered chatbots.

### Key Features

✨ **For Students:**
- 📱 Mobile-first experience (Flutter iOS & Android)
- 📅 Interactive timetable with reminders
- ✅ Real-time attendance tracking
- 📝 Assignment submission and tracking
- 📊 Marks and performance analytics
- 🤖 AI chatbot for instant queries
- 🔔 Push notifications for important updates

✨ **For Faculty:**
- 📲 Dedicated faculty interface
- ✅ Quick attendance marking (bulk operations)
- 📝 Assignment creation and grading
- 📊 Student performance insights
- 📢 Notice board management
- 👥 Class and subject management

✨ **For Administrators:**
- 💻 Comprehensive web console (React)
- 👥 User management (students, faculty, admins)
- 🏢 Department and course management
- ⏰ Timetable scheduling
- 📊 Advanced analytics and reporting
- 💰 Fee management
- 🤖 Chatbot knowledge base management
- 🎫 Support ticket system

---

## 🏗️ Architecture

Brahma Valley follows a modern microservices architecture built on AWS cloud infrastructure:

```
┌─────────────────────────────────────────────────────────────┐
│                      Client Layer                            │
│  ┌────────────────┐              ┌────────────────┐         │
│  │ Flutter Mobile │              │  React Admin   │         │
│  │  iOS & Android │              │    Console     │         │
│  └────────────────┘              └────────────────┘         │
└───────────────────────┬──────────────────┬──────────────────┘
                        │                  │
            ┌───────────▼──────────────────▼──────────┐
            │      CloudFront CDN                      │
            │      Application Load Balancer           │
            └───────────┬──────────────────┬───────────┘
                        │                  │
    ┌───────────────────▼──────┐   ┌──────▼───────────────────┐
    │   Node.js/Express API    │   │   AI Chatbot Service     │
    │   (ECS Fargate)          │   │   RAG Pipeline           │
    └───────────┬───────────┬──┘   └──┬──────────────┬────────┘
                │           │         │              │
    ┌───────────▼──┐   ┌───▼─────────▼──┐   ┌──────▼──────┐
    │ PostgreSQL   │   │     Redis       │   │  Pinecone   │
    │   (RDS)      │   │ (ElastiCache)   │   │ Vector DB   │
    └──────────────┘   └─────────────────┘   └─────────────┘
```

### Technology Stack

**Frontend:**
- 📱 **Mobile:** Flutter 3.16+ (Dart)
- 💻 **Admin Console:** React 18 + TypeScript
- 🎨 **UI Libraries:** Material Design, Ant Design

**Backend:**
- 🚀 **API Server:** Node.js 20 + Express + TypeScript
- 🤖 **Chatbot:** Node.js with RAG pipeline
- 🗄️ **Database:** PostgreSQL 15 (AWS RDS Multi-AZ)
- ⚡ **Cache:** Redis 7 (AWS ElastiCache)
- 📦 **ORM:** Prisma 5
- 🔐 **Auth:** JWT with refresh tokens

**Infrastructure:**
- ☁️ **Cloud:** AWS (ECS Fargate, RDS, S3, CloudFront, VPC)
- 🐳 **Containers:** Docker + Docker Compose
- 🔄 **CI/CD:** GitHub Actions
- 📊 **Monitoring:** CloudWatch, X-Ray
- 🔒 **Secrets:** AWS Secrets Manager

**External Services:**
- 🔔 **Push Notifications:** Firebase Cloud Messaging
- 🤖 **AI/LLM:** OpenAI GPT-4
- 🔍 **Vector Search:** Pinecone / Weaviate
- 📧 **Email:** AWS SES

---

## 📚 Documentation

Comprehensive documentation is available in the `/docs` directory:

### Core Documentation

📖 **[Complete Documentation Hub](./docs/README.md)**

| Document | Description |
|----------|-------------|
| **[System Architecture](./docs/architecture/system-architecture.md)** | High-level architecture, component details, technology stack |
| **[Database Schema & ERD](./docs/architecture/database-schema.md)** | Complete database design, SQL schema, relationships |
| **[OpenAPI Specification](./docs/api/openapi.yaml)** | REST API documentation with all endpoints |
| **[Chatbot Architecture](./docs/chatbot/chatbot-flow.md)** | AI chatbot flow, RAG pipeline, multilingual support |
| **[Wireframe Descriptions](./docs/wireframes/wireframe-descriptions.md)** | UI/UX specifications for all screens |
| **[Deployment Blueprint](./docs/deployment/deployment-blueprint.md)** | Infrastructure, AWS setup, CI/CD, monitoring |
| **[Product Roadmap](./docs/roadmap.md)** | Development phases, timelines, future features |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ LTS
- **PostgreSQL** 15+
- **Redis** 7+
- **Docker** & Docker Compose (optional, for containerized development)
- **Flutter** 3.16+ (for mobile development)
- **AWS Account** (for deployment)

### Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/brahma-valley/brahma-valley.git
   cd brahma-valley
   ```

2. **Backend API Setup:**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your database credentials
   npx prisma migrate dev
   npx prisma generate
   npm run dev
   ```

3. **Mobile App Setup:**
   ```bash
   cd mobile
   flutter pub get
   flutter run
   ```

4. **Admin Console Setup:**
   ```bash
   cd admin
   npm install
   cp .env.example .env
   # Edit .env with API URL
   npm run dev
   ```

5. **Chatbot Service Setup:**
   ```bash
   cd chatbot
   npm install
   cp .env.example .env
   # Add OpenAI API key and Pinecone credentials
   npm run dev
   ```

### Using Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

## 🧪 Testing

### Run All Tests

```bash
# Backend tests
cd backend
npm run test           # Unit tests
npm run test:integration  # Integration tests
npm run test:coverage  # Coverage report

# Flutter tests
cd mobile
flutter test --coverage

# Admin console tests
cd admin
npm run test
```

### CI/CD Pipeline

The project includes a comprehensive GitHub Actions workflow (`.github/workflows/ci-cd.yml`) that:

✅ **Lints and tests** all code (backend, chatbot, Flutter, admin)  
✅ **Builds Docker images** and pushes to registry  
✅ **Runs Prisma migrations** on staging/production databases  
✅ **Deploys to environments** (staging automatically, production with approval)  
✅ **Builds mobile apps** (Android APK, iOS)  
✅ **Reports coverage** to Codecov

**Status:** The CI/CD pipeline is configured and ready to run when code is committed to the repository.

---

## 📊 Project Structure

```
brahma-valley/
├── .github/
│   └── workflows/
│       └── ci-cd.yml              # GitHub Actions CI/CD pipeline
├── backend/                       # Node.js/Express API
│   ├── src/
│   ├── prisma/
│   ├── tests/
│   ├── Dockerfile
│   └── package.json
├── chatbot/                       # AI Chatbot service
│   ├── src/
│   ├── tests/
│   ├── Dockerfile
│   └── package.json
├── mobile/                        # Flutter mobile app
│   ├── lib/
│   ├── test/
│   └── pubspec.yaml
├── admin/                         # React admin console
│   ├── src/
│   ├── tests/
│   └── package.json
├── docs/                          # Documentation
│   ├── README.md
│   ├── architecture/
│   ├── api/
│   ├── chatbot/
│   ├── wireframes/
│   ├── deployment/
│   └── roadmap.md
├── infrastructure/                # Infrastructure as Code (Terraform/CloudFormation)
│   ├── terraform/
│   └── cloudformation/
├── docker-compose.yml             # Local development environment
├── .gitattributes
└── README.md                      # This file
```

---

## 🔐 Security

Security is a top priority for Brahma Valley:

- 🔒 **Authentication:** JWT-based with refresh tokens
- 🛡️ **Authorization:** Role-based access control (RBAC)
- 🔐 **Encryption:** 
  - At rest: AES-256 (RDS, S3)
  - In transit: TLS 1.3
- 🔑 **Secrets:** AWS Secrets Manager
- 🚨 **Monitoring:** CloudWatch alarms, security audits
- 🛡️ **WAF:** AWS WAF with rate limiting, bot protection
- 📋 **Compliance:** GDPR-compliant data handling

### Reporting Security Issues

Please report security vulnerabilities to: **security@brahmavalley.edu**

Do not create public GitHub issues for security concerns.

---

## 🤝 Contributing

We welcome contributions from the community! Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting pull requests.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m "feat: add new feature"`
4. Push to your fork: `git push origin feature/your-feature-name`
5. Create a Pull Request

### Code Style

- **Backend:** ESLint + Prettier (run `npm run lint`)
- **Flutter:** Dart analyzer + dart format
- **Commit Messages:** Follow [Conventional Commits](https://www.conventionalcommits.org/)

---

## 📈 Project Status

| Phase | Status | Progress |
|-------|--------|----------|
| **Phase 1:** Foundation | ✅ Complete | 100% |
| **Phase 2:** Core Features | 🚧 In Progress | 60% |
| **Phase 3:** AI & Launch | 📅 Planned | 0% |
| **Phase 4:** Advanced Features | 📅 Planned | 0% |

**Current Version:** v0.2.0 (Pre-release)  
**Next Release:** v1.0.0 (Q3 2024)

See [Roadmap](./docs/roadmap.md) for detailed timeline and features.

---

## 🎯 Roadmap Highlights

### Q1 2024 - Foundation ✅
- Infrastructure setup
- Authentication & RBAC
- Basic CRUD operations

### Q2 2024 - Core Features 🚧
- Student mobile app
- Faculty features
- Admin console MVP

### Q3 2024 - Launch 📅
- AI chatbot integration
- Production deployment
- Mobile app store release

### Q4 2024 - Advanced Features 📅
- Advanced AI capabilities
- Analytics & reporting
- Fee management

See the [full roadmap](./docs/roadmap.md) for details.

---

## 📞 Support

### For Developers
- 📖 **Documentation:** [docs/README.md](./docs/README.md)
- 🐛 **Issues:** [GitHub Issues](https://github.com/brahma-valley/brahma-valley/issues)
- 💬 **Discussions:** [GitHub Discussions](https://github.com/brahma-valley/brahma-valley/discussions)

### For Users
- 📧 **Email:** support@brahmavalley.edu
- 🤖 **In-app Support:** Use the chatbot or support ticket system
- 📞 **Phone:** +91-XXX-XXX-XXXX (Business hours)

### For Administrators
- 📧 **DevOps:** devops@brahmavalley.edu
- 🚨 **Emergency:** 24/7 on-call via PagerDuty

---

## 📄 License

This project is proprietary software. © 2024 Brahma Valley. All rights reserved.

For licensing inquiries, contact: **licensing@brahmavalley.edu**

---

## 🙏 Acknowledgments

Built with ❤️ by the Brahma Valley team.

Special thanks to:
- The open-source community for amazing tools and libraries
- Our early adopters for valuable feedback
- AWS for cloud infrastructure support

### Technologies We Love

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Flutter](https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white)](https://flutter.dev/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white)](https://aws.amazon.com/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

---

## ⭐ Star Us!

If you find this project useful, please consider giving it a star ⭐ on GitHub!

---

**Last Updated:** December 15, 2024  
**Maintained by:** Brahma Valley Development Team  
**Website:** [www.brahmavalley.edu](https://www.brahmavalley.edu) (coming soon)
