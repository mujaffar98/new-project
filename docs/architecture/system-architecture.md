# Brahma Valley - System Architecture

## High-Level Architecture Overview

Brahma Valley is a comprehensive education management system designed with a modern, scalable microservices architecture. The system serves three primary user roles: Students, Faculty, and Administrators.

## Architecture Diagram

```mermaid
flowchart TB
    subgraph "Client Layer"
        MA[Flutter Mobile App<br/>iOS & Android]
        AC[React Admin Console<br/>Web Application]
    end

    subgraph "CDN & Edge"
        CF[CloudFront CDN]
    end

    subgraph "AWS Cloud Infrastructure"
        subgraph "Network Layer"
            ALB[Application Load Balancer]
            VPC[VPC with Public/Private Subnets]
        end

        subgraph "Application Layer - ECS/Fargate"
            API[Node.js/Express API<br/>Main Backend Service]
            CHAT[AI Chatbot Service<br/>RAG Pipeline]
        end

        subgraph "Data Layer"
            RDS[(PostgreSQL RDS<br/>Primary Database)]
            S3[S3 Bucket<br/>File Storage]
            VECTOR[(Pinecone/Weaviate<br/>Vector Database)]
        end

        subgraph "External Services"
            FCM[Firebase Cloud Messaging<br/>Push Notifications]
        end

        subgraph "Monitoring & Logging"
            CW[CloudWatch Logs & Metrics]
            XR[X-Ray Tracing]
        end
    end

    subgraph "AI/ML Services"
        LLM[OpenAI API / Custom LLM<br/>Natural Language Processing]
        EMB[Embedding Service<br/>Vector Generation]
    end

    MA --> CF
    AC --> CF
    CF --> ALB
    ALB --> API
    ALB --> CHAT

    API --> RDS
    API --> S3
    API --> FCM
    CHAT --> RDS
    CHAT --> VECTOR
    CHAT --> LLM
    CHAT --> EMB

    API --> CW
    CHAT --> CW
    API --> XR
    CHAT --> XR
```

## Component Details

### Frontend Applications

#### Flutter Mobile App
- **Platform**: iOS & Android (Single codebase)
- **Key Features**:
  - Student portal (attendance, marks, assignments, timetable)
  - Faculty portal (attendance marking, grading, notices)
  - AI chatbot integration
  - Push notifications
  - Dark/Light theme support
  - Offline-first capability
- **State Management**: Bloc/Provider
- **Authentication**: JWT tokens with refresh mechanism

#### React Admin Console
- **Framework**: React 18+ with TypeScript
- **UI Library**: Material-UI / Ant Design
- **Key Features**:
  - Student/Faculty/Course management
  - Department & curriculum administration
  - Timetable scheduling
  - Fee management
  - Analytics dashboard
  - Chatbot knowledge base management
  - Support ticket system
- **State Management**: Redux Toolkit / Zustand
- **Authentication**: JWT tokens with refresh mechanism

### Backend Services

#### Node.js/Express Main API
- **Runtime**: Node.js 20+ LTS
- **Framework**: Express.js
- **Key Responsibilities**:
  - RESTful API endpoints
  - Authentication & Authorization (JWT)
  - Role-based access control (RBAC)
  - Business logic orchestration
  - File upload/download management
  - Real-time notifications
- **Database ORM**: Prisma
- **Validation**: Zod / Joi
- **Security**: Helmet, CORS, Rate limiting

#### AI Chatbot Microservice
- **Runtime**: Node.js / Python (FastAPI)
- **Key Responsibilities**:
  - RAG (Retrieval-Augmented Generation) pipeline
  - Query processing & personalization
  - Multilingual support (English, Hindi, Regional languages)
  - Fallback-to-admin logic
  - Knowledge base indexing
- **Vector Operations**: Pinecone/Weaviate SDK
- **LLM Integration**: OpenAI API / Hugging Face models
- **Caching**: Redis for conversation context

### Data Layer

#### PostgreSQL Database (AWS RDS)
- **Version**: PostgreSQL 15+
- **Configuration**: Multi-AZ deployment for high availability
- **Backup**: Automated daily snapshots, 7-day retention
- **Schema**: Normalized relational model (see ERD documentation)
- **Key Tables**:
  - User management (students, faculty, admins)
  - Academic data (courses, subjects, enrollments)
  - Operational data (attendance, marks, assignments)
  - Communication (notices, events, support tickets)
  - Chatbot knowledge base

#### Pinecone/Weaviate Vector Database
- **Purpose**: Semantic search for chatbot RAG
- **Data Stored**:
  - Course material embeddings
  - FAQ embeddings
  - Historical query patterns
  - Personalized student context
- **Indexing Strategy**: Namespaced by tenant/institution

#### AWS S3
- **Purpose**: Object storage for files
- **Buckets**:
  - `brahma-valley-uploads`: Assignment submissions, documents
  - `brahma-valley-static`: Public assets, course materials
  - `brahma-valley-backups`: Database backups, logs
- **Security**: Pre-signed URLs for temporary access
- **Lifecycle**: Automated archival to Glacier after 90 days

### Infrastructure & Networking

#### AWS VPC
- **Structure**:
  - Public subnets: Load balancers, NAT gateways
  - Private subnets: ECS tasks, RDS instances
  - Availability Zones: Multi-AZ deployment (2+ zones)
- **Security Groups**: Restrictive ingress/egress rules
- **Network ACLs**: Additional layer of defense

#### Application Load Balancer
- **Features**:
  - SSL/TLS termination (ACM certificates)
  - Path-based routing (/api/*, /chatbot/*)
  - Health checks for ECS services
  - WebSocket support for real-time features

#### ECS/Fargate
- **Container Orchestration**: AWS ECS with Fargate (serverless)
- **Services**:
  - `brahma-api`: Main backend API (3+ tasks)
  - `brahma-chatbot`: AI chatbot service (2+ tasks)
- **Auto-scaling**: Target tracking based on CPU/memory
- **Service Discovery**: AWS Cloud Map for inter-service communication

#### CloudFront CDN
- **Purpose**: Global content delivery
- **Cached Content**:
  - Static assets (images, CSS, JS bundles)
  - API responses with appropriate TTL
- **Origin**: S3 for static files, ALB for dynamic content

### External Services

#### Firebase Cloud Messaging
- **Purpose**: Push notifications to mobile devices
- **Use Cases**:
  - Attendance alerts
  - Assignment deadlines
  - Exam schedules
  - Notice board updates
  - Chatbot responses (optional)

#### OpenAI / LLM Services
- **Models**: GPT-4 / GPT-3.5-turbo
- **Use Cases**:
  - Natural language understanding
  - Context-aware responses
  - Multilingual translation
- **Fallback**: Local fine-tuned models for cost optimization

### Monitoring & Observability

#### CloudWatch
- **Logs**: Centralized logging for all services
- **Metrics**: Custom application metrics, service health
- **Alarms**: Automated alerts for anomalies
- **Dashboards**: Real-time operational visibility

#### X-Ray
- **Purpose**: Distributed tracing
- **Benefits**: Performance bottleneck identification, service dependency mapping

## Security Architecture

### Authentication & Authorization
- **Strategy**: JWT-based authentication
- **Token Types**:
  - Access tokens (15-minute expiry)
  - Refresh tokens (7-day expiry)
- **Storage**: Secure storage on client (Keychain/Keystore for mobile)
- **RBAC Roles**:
  - Student: View own data, submit assignments
  - Faculty: Manage courses, mark attendance, grade assignments
  - Admin: Full system access, user management
  - Super Admin: Multi-tenant management (if applicable)

### Data Security
- **Encryption at Rest**: AES-256 for RDS, S3
- **Encryption in Transit**: TLS 1.3 for all communications
- **Secrets Management**: AWS Secrets Manager for credentials
- **API Security**: Rate limiting, input validation, SQL injection prevention

### Compliance
- **Data Privacy**: GDPR-compliant data handling
- **Audit Logs**: All administrative actions logged
- **Backup & Recovery**: Regular backups with tested restoration procedures

## Scalability Considerations

### Horizontal Scaling
- **ECS Tasks**: Auto-scaling based on load
- **Database**: Read replicas for reporting queries
- **Caching**: Redis/ElastiCache for session management

### Performance Optimization
- **CDN**: CloudFront for global low-latency access
- **Database Indexing**: Strategic indexes on frequently queried columns
- **API Response Caching**: Redis caching layer
- **Lazy Loading**: Pagination for large datasets

### Cost Optimization
- **Fargate Spot**: Use Spot instances for non-critical workloads
- **S3 Lifecycle**: Automatic transition to cheaper storage classes
- **RDS Reserved Instances**: For predictable baseline load
- **CloudWatch Log Retention**: 30-day default, 1-year for audit logs

## Technology Stack Summary

| Component | Technology | Version |
|-----------|-----------|---------|
| Mobile App | Flutter | 3.x |
| Admin Console | React + TypeScript | 18.x |
| Backend API | Node.js + Express | 20.x LTS |
| Chatbot Service | Node.js / Python FastAPI | 20.x / 3.11+ |
| Database | PostgreSQL | 15.x |
| ORM | Prisma | 5.x |
| Vector DB | Pinecone / Weaviate | Latest |
| Container Runtime | Docker | 24.x |
| Orchestration | AWS ECS Fargate | - |
| CDN | AWS CloudFront | - |
| Storage | AWS S3 | - |
| Notifications | Firebase Cloud Messaging | Latest |
| LLM | OpenAI GPT-4 | Latest |
| Monitoring | CloudWatch + X-Ray | - |

## Design Principles

1. **Microservices Architecture**: Loosely coupled services for independent scaling
2. **API-First Design**: OpenAPI specification drives development
3. **Security by Default**: Zero-trust network model, least privilege access
4. **Cloud-Native**: Leverage managed AWS services for operational excellence
5. **Mobile-First**: Optimized for mobile user experience
6. **Resilience**: Circuit breakers, retries, graceful degradation
7. **Observability**: Comprehensive logging, metrics, and tracing
8. **Cost-Efficiency**: Right-sized resources, auto-scaling, spot instances

## Next Steps

Refer to the following documents for detailed information:
- [Database Schema & ERD](../architecture/database-schema.md)
- [API Specification](../api/openapi.yaml)
- [Chatbot Architecture](../chatbot/chatbot-flow.md)
- [Deployment Blueprint](../deployment/deployment-blueprint.md)
- [Wireframes](../wireframes/wireframe-descriptions.md)
- [Roadmap](../roadmap.md)
