# Brahma Valley - Deployment Blueprint

## Overview

This document outlines the complete deployment architecture, infrastructure setup, CI/CD pipelines, and operational procedures for the Brahma Valley Education Management System.

---

## Environments

### 1. Development Environment

**Purpose:** Local development and initial testing

**Infrastructure:**
- Local machines (developer workstations)
- Docker Compose for service orchestration
- Local PostgreSQL instance
- Mock external services (Firebase, OpenAI)

**Configuration:**
```yaml
Environment: development
API URL: http://localhost:3000
Database: localhost:5432/brahma_dev
Redis: localhost:6379
S3: MinIO local instance
Log Level: debug
Hot Reload: enabled
```

**Access:**
- Developers only
- No authentication required
- Seed data for testing

---

### 2. Staging Environment

**Purpose:** Pre-production testing, QA, UAT

**Infrastructure:**
- AWS ECS Fargate (1 task per service)
- RDS PostgreSQL (db.t3.small, single AZ)
- ElastiCache Redis (cache.t3.micro)
- S3 (staging bucket)
- Pinecone (free tier namespace)

**Configuration:**
```yaml
Environment: staging
API URL: https://staging-api.brahmavalley.edu
Database: staging-rds.amazonaws.com
Redis: staging-redis.amazonaws.com
S3 Bucket: brahma-valley-staging
Log Level: info
Auto-scaling: disabled
```

**Access:**
- Developers, QA team, stakeholders
- Authentication required
- Test data (anonymized production data)

**Deployment:**
- Automated via GitHub Actions on merge to `develop` branch
- Manual approval not required
- Deployed on every commit to develop

---

### 3. Production Environment

**Purpose:** Live system serving real users

**Infrastructure:**
- AWS ECS Fargate (3+ tasks per service, multi-AZ)
- RDS PostgreSQL (db.r5.large, Multi-AZ)
- ElastiCache Redis (cache.r5.large, cluster mode)
- S3 (production buckets with versioning)
- CloudFront CDN
- Pinecone (production namespace)
- Route 53 for DNS

**Configuration:**
```yaml
Environment: production
API URL: https://api.brahmavalley.edu
Database: prod-rds.amazonaws.com (replica for reads)
Redis: prod-redis.amazonaws.com
S3 Bucket: brahma-valley-production
Log Level: warn
Auto-scaling: enabled
Backup: enabled (daily)
Monitoring: full observability
```

**Access:**
- Production users (students, faculty, admins)
- DevOps team (read-only)
- Emergency break-glass access

**Deployment:**
- Automated via GitHub Actions on merge to `main` branch
- **Manual approval required**
- Deployment window: Off-peak hours (10 PM - 6 AM IST)
- Rollback strategy in place

---

## AWS Services Architecture

### Compute Layer

#### ECS Fargate

**Service Configuration:**

```yaml
brahma-api-service:
  cluster: brahma-valley-production
  task_definition: brahma-api:latest
  desired_count: 3
  launch_type: FARGATE
  network_mode: awsvpc
  cpu: 1024  # 1 vCPU
  memory: 2048  # 2 GB
  
  container:
    image: brahmavalley/api:latest
    port: 3000
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DB_URL}
      - REDIS_URL=${REDIS_URL}
    secrets:
      - JWT_SECRET
      - OPENAI_API_KEY
    
  health_check:
    path: /health
    interval: 30
    timeout: 5
    healthy_threshold: 2
    unhealthy_threshold: 3
  
  auto_scaling:
    min_capacity: 3
    max_capacity: 10
    target_cpu: 70
    target_memory: 80
    scale_in_cooldown: 300
    scale_out_cooldown: 60

brahma-chatbot-service:
  cluster: brahma-valley-production
  task_definition: brahma-chatbot:latest
  desired_count: 2
  launch_type: FARGATE
  cpu: 2048  # 2 vCPU (AI processing)
  memory: 4096  # 4 GB
  
  auto_scaling:
    min_capacity: 2
    max_capacity: 8
    target_cpu: 75
```

**Advantages:**
- No server management
- Automatic scaling
- Pay per use
- Integrated with AWS ecosystem

---

### Database Layer

#### Amazon RDS PostgreSQL

**Production Configuration:**

```yaml
Instance Class: db.r5.large (2 vCPU, 16 GB RAM)
Engine: PostgreSQL 15.4
Multi-AZ: enabled
Storage: 500 GB SSD (gp3)
Storage Autoscaling: enabled (max 1 TB)
IOPS: 3000 provisioned

Backup:
  Automated: enabled
  Retention: 7 days
  Window: 03:00-04:00 UTC
  
Point-in-Time Recovery: enabled (7 days)

Read Replica:
  Instance: db.r5.large
  Region: Same (for read scaling)
  Lag Monitor: CloudWatch alarm

Security:
  Encryption at rest: enabled (KMS)
  Encryption in transit: required (SSL/TLS)
  VPC: private subnet
  Security Group: restrictive (ECS only)

Monitoring:
  Enhanced Monitoring: enabled (60s granularity)
  Performance Insights: enabled
  CloudWatch Alarms:
    - CPU > 80%
    - Free Storage < 10 GB
    - Connection Count > 80% max
    - Replica Lag > 60s
```

**Connection Pooling:**
- PgBouncer as middleware
- Max connections: 100 per service
- Pool mode: transaction
- Idle timeout: 600s

**Maintenance:**
- Window: Sunday 04:00-05:00 UTC
- Auto minor version upgrade: enabled
- Major version upgrade: manual (with testing)

---

#### Amazon ElastiCache for Redis

**Configuration:**

```yaml
Node Type: cache.r5.large
Engine: Redis 7.0
Cluster Mode: enabled
Shards: 2
Replicas per shard: 2
Multi-AZ: enabled

Security:
  Encryption in transit: enabled
  Encryption at rest: enabled
  Auth token: enabled
  VPC: private subnet

Use Cases:
  - Session storage (TTL: 7 days)
  - API response caching (TTL: 5 minutes)
  - Rate limiting counters (TTL: 1 hour)
  - Chatbot conversation context (TTL: 30 minutes)

Eviction Policy: allkeys-lru
Max Memory: 80% of available
```

---

### Storage Layer

#### Amazon S3

**Bucket Structure:**

```
brahma-valley-production/
├── uploads/
│   ├── assignments/
│   ├── profiles/
│   └── documents/
├── static/
│   ├── images/
│   ├── css/
│   └── js/
└── backups/
    ├── database/
    └── logs/
```

**Configuration:**

```yaml
Bucket: brahma-valley-production

Versioning: enabled
Encryption: AES-256 (SSE-S3)
Access: Private (pre-signed URLs)
CORS: configured for web app

Lifecycle Policies:
  - uploads/*:
      transition_to_ia: 30 days
      transition_to_glacier: 90 days
      expiration: 2 years
  
  - static/*:
      never_expire: true
  
  - backups/*:
      transition_to_glacier: 7 days
      expiration: 90 days

Replication:
  Destination: brahma-valley-dr (us-west-2)
  Rule: Replicate all objects
  Purpose: Disaster recovery

CloudFront Distribution:
  Origin: brahma-valley-production
  Cache Behavior:
    - static/*: cache 1 year
    - uploads/*: cache 1 day (with invalidation)
  SSL Certificate: ACM
  Custom Domain: cdn.brahmavalley.edu
```

---

### Networking Layer

#### VPC Architecture

```
VPC: brahma-valley-vpc (10.0.0.0/16)

Availability Zones: 3 (us-east-1a, us-east-1b, us-east-1c)

Subnets:
  Public Subnets (Internet-facing):
    - public-subnet-1a: 10.0.1.0/24
    - public-subnet-1b: 10.0.2.0/24
    - public-subnet-1c: 10.0.3.0/24
    Resources: ALB, NAT Gateways
  
  Private Subnets (Application):
    - private-app-1a: 10.0.11.0/24
    - private-app-1b: 10.0.12.0/24
    - private-app-1c: 10.0.13.0/24
    Resources: ECS tasks (API, Chatbot)
  
  Private Subnets (Data):
    - private-data-1a: 10.0.21.0/24
    - private-data-1b: 10.0.22.0/24
    - private-data-1c: 10.0.23.0/24
    Resources: RDS, ElastiCache

Internet Gateway: attached to VPC
NAT Gateways: 3 (one per AZ for high availability)

Route Tables:
  - Public: routes to Internet Gateway
  - Private: routes to NAT Gateway
```

#### Application Load Balancer

```yaml
Name: brahma-valley-alb
Scheme: internet-facing
IP Address Type: ipv4
Subnets: public-subnet-1a, public-subnet-1b, public-subnet-1c

Listeners:
  - Port: 80
    Protocol: HTTP
    Default Action: Redirect to HTTPS
  
  - Port: 443
    Protocol: HTTPS
    SSL Certificate: *.brahmavalley.edu (ACM)
    Default Action: Forward to api-target-group

Target Groups:
  api-target-group:
    Port: 3000
    Protocol: HTTP
    Health Check: /health
    Deregistration Delay: 30s
    Stickiness: disabled
  
  chatbot-target-group:
    Port: 8000
    Protocol: HTTP
    Health Check: /health
    Stickiness: enabled (for WebSocket)

Rules:
  - Path: /api/*
    Target: api-target-group
  
  - Path: /chatbot/*
    Target: chatbot-target-group

Security:
  - SSL Policy: ELBSecurityPolicy-TLS-1-2-2017-01
  - Access Logs: enabled (S3)
  - WAF: attached (see security section)
```

#### Security Groups

```yaml
alb-sg:
  Inbound:
    - Port 80 (HTTP) from 0.0.0.0/0
    - Port 443 (HTTPS) from 0.0.0.0/0
  Outbound:
    - All to ecs-sg

ecs-sg:
  Inbound:
    - Port 3000 from alb-sg
    - Port 8000 from alb-sg
  Outbound:
    - Port 5432 to rds-sg
    - Port 6379 to redis-sg
    - Port 443 to 0.0.0.0/0 (external APIs)

rds-sg:
  Inbound:
    - Port 5432 from ecs-sg
  Outbound:
    - None

redis-sg:
  Inbound:
    - Port 6379 from ecs-sg
  Outbound:
    - None
```

---

### Content Delivery

#### CloudFront CDN

```yaml
Distribution: brahma-valley-cdn

Origins:
  - Origin ID: S3-static
    Domain: brahma-valley-production.s3.amazonaws.com
    Path: /static
    Origin Access Identity: enabled
  
  - Origin ID: ALB-api
    Domain: brahma-valley-alb-123456.us-east-1.elb.amazonaws.com
    Protocol: HTTPS only

Behaviors:
  - Path: /static/*
    Origin: S3-static
    Cache Policy: CachingOptimized
    Compress: true
    Viewer Protocol: Redirect to HTTPS
  
  - Path: /api/*
    Origin: ALB-api
    Cache Policy: CachingDisabled
    Allowed Methods: ALL
  
  - Path: /*
    Origin: ALB-api
    Cache Policy: Managed-CachingOptimized

SSL Certificate: *.brahmavalley.edu (ACM)
Custom Domain: cdn.brahmavalley.edu
Price Class: Use All Edge Locations
HTTP Version: HTTP/2, HTTP/3
```

---

## External Services

### Firebase Cloud Messaging

**Configuration:**

```yaml
Project: brahma-valley-prod
Service Account: firebase-admin-sa

Android App:
  Package Name: com.brahmavalley.student
  SHA-1: [production certificate fingerprint]

iOS App:
  Bundle ID: com.brahmavalley.student
  APNs Key: uploaded

Web Push:
  VAPID Key: configured

Topics:
  - all_students
  - all_faculty
  - department_{dept_id}
  - course_{course_id}
  - year_{year}

Message Types:
  - Attendance alert
  - Assignment deadline
  - Exam notification
  - Notice board update
  - Chatbot response (optional)

Rate Limits:
  - 500 messages/second
  - 10,000,000 messages/month (free tier)
```

**Integration:**
```javascript
// Backend: Send notification
const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

async function sendNotification(userId, title, body) {
  const message = {
    notification: { title, body },
    token: userFCMToken,
    data: {
      click_action: 'FLUTTER_NOTIFICATION_CLICK',
      route: '/attendance',
      userId: userId
    }
  };
  
  await admin.messaging().send(message);
}
```

---

### Pinecone Vector Database

**Configuration:**

```yaml
Environment: us-east-1-aws
Index Name: brahma-valley-prod

Index Settings:
  Dimensions: 1536 (OpenAI embeddings)
  Metric: cosine
  Pods: 2 (p1.x1)
  Replicas: 2 (high availability)
  Shards: 1

Namespaces:
  - kb_articles_en
  - kb_articles_hi
  - course_materials
  - student_queries

Metadata Filters:
  - category (string)
  - language (string)
  - department_id (string)
  - created_at (timestamp)
  - relevance_score (float)

Security:
  API Key: stored in AWS Secrets Manager
  Network: Public (with API key auth)
  Rate Limit: 10,000 queries/day
```

**Alternative: Weaviate (Self-hosted option)**

```yaml
Deployment: ECS Fargate
Instance: 1 vCPU, 4 GB RAM
Storage: EBS volume (100 GB)
Vectorizer: text2vec-openai
Schema: Custom classes for articles, courses
```

---

### OpenAI API

**Configuration:**

```yaml
Organization: Brahma Valley
API Key: stored in AWS Secrets Manager

Models:
  Embeddings: text-embedding-ada-002
  Chat: gpt-4-turbo-preview (primary)
  Chat: gpt-3.5-turbo (fallback)

Rate Limits:
  GPT-4: 500 requests/minute
  GPT-3.5: 3,500 requests/minute
  Embeddings: 3,000 requests/minute

Cost Management:
  Budget Alert: $500/month
  Usage Tracking: CloudWatch custom metrics
  Fallback: Local model if quota exceeded

Best Practices:
  - Cache embeddings in database
  - Cache common responses in Redis
  - Use GPT-3.5 for simple queries
  - Implement request throttling
  - Monitor costs daily
```

---

## Logging & Monitoring

### CloudWatch Logs

**Log Groups:**

```yaml
/ecs/brahma-api:
  Retention: 30 days
  Filters:
    - errors: ERROR
    - warnings: WARN
    - auth_failures: "Authentication failed"

/ecs/brahma-chatbot:
  Retention: 30 days
  Filters:
    - low_confidence: "confidence < 0.5"
    - escalations: "escalated_to_admin"

/aws/rds/instance/brahma-prod:
  Retention: 7 days
  Metrics: error, slow_query

/aws/lambda/prisma-migrations:
  Retention: 14 days
```

**Log Aggregation:**
- Centralized logging via CloudWatch Logs Insights
- Export to S3 for long-term retention (1 year)
- Alerting via CloudWatch Alarms

---

### CloudWatch Metrics

**Application Metrics:**

```yaml
API Metrics:
  - RequestCount
  - ResponseTime (p50, p95, p99)
  - ErrorRate (4xx, 5xx)
  - AuthenticationSuccessRate
  - DatabaseConnectionPoolUtilization

Chatbot Metrics:
  - QueryCount
  - AverageConfidenceScore
  - EscalationRate
  - ResponseTime
  - VectorSearchLatency
  - LLMAPILatency

Business Metrics:
  - ActiveUsers (daily, weekly)
  - AttendanceMarkingRate
  - AssignmentSubmissionRate
  - NoticeViewRate
  - ChatbotEngagementRate
```

**Alarms:**

```yaml
Critical Alarms (PagerDuty):
  - API Error Rate > 5% (5 min)
  - Database CPU > 90% (5 min)
  - ECS Task Count < 2 (1 min)
  - RDS Connection Failure
  - ALB Unhealthy Target Count > 0

Warning Alarms (Email):
  - API Response Time p95 > 2s (10 min)
  - Database Storage < 20% (1 hour)
  - Redis Memory > 80%
  - OpenAI API Error Rate > 1%
```

---

### AWS X-Ray Tracing

**Configuration:**

```yaml
Sampling:
  Rate: 10% (reduce cost)
  Reservoir: 1 per second

Traced Services:
  - ECS tasks (API, Chatbot)
  - RDS queries
  - S3 operations
  - External API calls (OpenAI, Pinecone)

Service Map:
  Visualize: request flow from client to database
  Identify: bottlenecks and latency spikes

Annotations:
  - user_id
  - endpoint
  - error_type
  - db_query_time
```

---

### Application Monitoring (Optional: Datadog/New Relic)

**Alternative to native AWS monitoring:**

```yaml
APM: Datadog
Agent: datadog-agent sidecar container

Dashboards:
  - System Overview (CPU, Memory, Network)
  - Application Performance (API latency, throughput)
  - Database Performance (queries, locks)
  - User Experience (real user monitoring)

Alerts:
  - Anomaly detection on metrics
  - Error tracking and grouping
  - Downtime detection
```

---

## Security Measures

### Secrets Management

**AWS Secrets Manager:**

```yaml
Secrets:
  - /brahma/prod/db-credentials
  - /brahma/prod/jwt-secret
  - /brahma/prod/openai-api-key
  - /brahma/prod/pinecone-api-key
  - /brahma/prod/firebase-service-account

Rotation:
  - Database credentials: 90 days (automatic)
  - JWT secret: 180 days (manual)
  - API keys: on demand

Access:
  - ECS Task Role: read-only specific secrets
  - Developers: no direct access
  - Audit logs: CloudTrail
```

---

### Web Application Firewall (AWS WAF)

**Rules:**

```yaml
Rate Limiting:
  - /api/auth/login: 5 requests/5 min per IP
  - /api/*: 100 requests/min per IP
  - /chatbot/*: 50 requests/min per user

Geo-blocking:
  - Allow: India, USA (if applicable)
  - Block: High-risk countries

IP Reputation:
  - Block: Known malicious IPs (AWS Managed Rule)

SQL Injection Protection: enabled
XSS Protection: enabled
Bot Control: CAPTCHA challenge for suspicious traffic
```

---

### SSL/TLS Certificates

**AWS Certificate Manager (ACM):**

```yaml
Certificates:
  - *.brahmavalley.edu (wildcard)
    Validation: DNS (Route 53)
    Auto-renewal: enabled
    Used by: ALB, CloudFront

  - api.brahmavalley.edu
  - cdn.brahmavalley.edu
  - admin.brahmavalley.edu

TLS Version: 1.2 minimum (1.3 preferred)
```

---

### IAM Roles & Policies

**ECS Task Role:**

```json
{
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::brahma-valley-production/uploads/*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "secretsmanager:GetSecretValue"
      ],
      "Resource": "arn:aws:secretsmanager:*:*:secret:/brahma/prod/*"
    }
  ]
}
```

**Principle of Least Privilege:** Each service has minimal required permissions.

---

## CI/CD Pipeline

### GitHub Actions Workflow

**File:** `.github/workflows/ci-cd.yml`

```yaml
name: Brahma Valley CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

env:
  AWS_REGION: us-east-1
  ECR_REPOSITORY: brahma-valley
  ECS_CLUSTER: brahma-valley-production
  ECS_SERVICE_API: brahma-api-service
  ECS_SERVICE_CHATBOT: brahma-chatbot-service

jobs:
  # ==================== LINT & TEST ====================
  lint-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: cd backend && npm ci
      
      - name: Run ESLint
        run: cd backend && npm run lint
      
      - name: Run Prettier check
        run: cd backend && npm run format:check

  test-backend:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: cd backend && npm ci
      
      - name: Run tests
        run: cd backend && npm run test
        env:
          DATABASE_URL: postgresql://postgres:test@localhost:5432/test
          REDIS_URL: redis://localhost:6379
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          file: ./backend/coverage/lcov.info

  lint-flutter:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Flutter
        uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.16.0'
          channel: 'stable'
      
      - name: Get dependencies
        run: cd mobile && flutter pub get
      
      - name: Analyze code
        run: cd mobile && flutter analyze
      
      - name: Check formatting
        run: cd mobile && dart format --set-exit-if-changed .

  test-flutter:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Flutter
        uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.16.0'
      
      - name: Run tests
        run: cd mobile && flutter test --coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          file: ./mobile/coverage/lcov.info

  # ==================== BUILD & PUSH ====================
  build-backend:
    needs: [lint-backend, test-backend]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' || github.ref == 'refs/heads/develop'
    outputs:
      image-tag: ${{ steps.meta.outputs.tags }}
    steps:
      - uses: actions/checkout@v4
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ env.AWS_REGION }}
      
      - name: Login to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2
      
      - name: Extract metadata
        id: meta
        uses: docker/metadata-action@v5
        with:
          images: ${{ steps.login-ecr.outputs.registry }}/${{ env.ECR_REPOSITORY }}-api
          tags: |
            type=ref,event=branch
            type=sha,prefix={{branch}}-
      
      - name: Build and push Docker image
        uses: docker/build-push-action@v5
        with:
          context: ./backend
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}
          cache-from: type=gha
          cache-to: type=gha,mode=max

  build-chatbot:
    needs: [lint-backend, test-backend]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' || github.ref == 'refs/heads/develop'
    steps:
      - uses: actions/checkout@v4
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ env.AWS_REGION }}
      
      - name: Login to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2
      
      - name: Build and push chatbot image
        uses: docker/build-push-action@v5
        with:
          context: ./chatbot
          push: true
          tags: ${{ steps.login-ecr.outputs.registry }}/${{ env.ECR_REPOSITORY }}-chatbot:${{ github.sha }}

  build-flutter-android:
    needs: [lint-flutter, test-flutter]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Java
        uses: actions/setup-java@v3
        with:
          distribution: 'zulu'
          java-version: '17'
      
      - name: Setup Flutter
        uses: subosito/flutter-action@v2
        with:
          flutter-version: '3.16.0'
      
      - name: Decode keystore
        run: |
          echo "${{ secrets.ANDROID_KEYSTORE_BASE64 }}" | base64 -d > android/app/keystore.jks
      
      - name: Build APK
        run: |
          cd mobile
          flutter build apk --release --build-number=${{ github.run_number }}
        env:
          KEYSTORE_PASSWORD: ${{ secrets.KEYSTORE_PASSWORD }}
          KEY_ALIAS: ${{ secrets.KEY_ALIAS }}
          KEY_PASSWORD: ${{ secrets.KEY_PASSWORD }}
      
      - name: Upload to Play Store (beta track)
        uses: r0adkll/upload-google-play@v1
        with:
          serviceAccountJsonPlainText: ${{ secrets.GOOGLE_PLAY_SERVICE_ACCOUNT }}
          packageName: com.brahmavalley.student
          releaseFiles: mobile/build/app/outputs/flutter-apk/app-release.apk
          track: beta

  # ==================== DATABASE MIGRATIONS ====================
  run-migrations:
    needs: [build-backend]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' || github.ref == 'refs/heads/develop'
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: cd backend && npm ci
      
      - name: Run Prisma migrations
        run: cd backend && npx prisma migrate deploy
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
      
      - name: Generate Prisma Client
        run: cd backend && npx prisma generate

  # ==================== DEPLOY ====================
  deploy-staging:
    needs: [build-backend, build-chatbot, run-migrations]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/develop'
    environment:
      name: staging
      url: https://staging-api.brahmavalley.edu
    steps:
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ env.AWS_REGION }}
      
      - name: Deploy to ECS (API)
        run: |
          aws ecs update-service \
            --cluster brahma-valley-staging \
            --service brahma-api-service \
            --force-new-deployment
      
      - name: Deploy to ECS (Chatbot)
        run: |
          aws ecs update-service \
            --cluster brahma-valley-staging \
            --service brahma-chatbot-service \
            --force-new-deployment
      
      - name: Wait for deployment
        run: |
          aws ecs wait services-stable \
            --cluster brahma-valley-staging \
            --services brahma-api-service brahma-chatbot-service

  deploy-production:
    needs: [build-backend, build-chatbot, run-migrations]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    environment:
      name: production
      url: https://api.brahmavalley.edu
    steps:
      - name: Manual approval checkpoint
        uses: trstringer/manual-approval@v1
        with:
          secret: ${{ github.TOKEN }}
          approvers: devops-team
          minimum-approvals: 1
          issue-title: "Deploy to Production - ${{ github.sha }}"
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ env.AWS_REGION }}
      
      - name: Blue/Green Deployment (API)
        run: |
          # Update task definition with new image
          NEW_TASK_DEF=$(aws ecs describe-task-definition \
            --task-definition brahma-api \
            --query 'taskDefinition' | \
            jq --arg IMAGE "$ECR_REGISTRY/$ECR_REPOSITORY-api:${{ github.sha }}" \
            '.containerDefinitions[0].image = $IMAGE')
          
          # Register new task definition
          NEW_TASK_INFO=$(aws ecs register-task-definition --cli-input-json "$NEW_TASK_DEF")
          NEW_REVISION=$(echo $NEW_TASK_INFO | jq -r '.taskDefinition.revision')
          
          # Update service
          aws ecs update-service \
            --cluster ${{ env.ECS_CLUSTER }} \
            --service ${{ env.ECS_SERVICE_API }} \
            --task-definition brahma-api:$NEW_REVISION \
            --force-new-deployment
      
      - name: Wait for deployment
        run: |
          aws ecs wait services-stable \
            --cluster ${{ env.ECS_CLUSTER }} \
            --services ${{ env.ECS_SERVICE_API }} ${{ env.ECS_SERVICE_CHATBOT }}
      
      - name: Smoke tests
        run: |
          curl -f https://api.brahmavalley.edu/health || exit 1
          curl -f https://api.brahmavalley.edu/chatbot/health || exit 1
      
      - name: Notify deployment success
        uses: 8398a7/action-slack@v3
        with:
          status: success
          text: 'Production deployment successful!'
          webhook_url: ${{ secrets.SLACK_WEBHOOK }}
      
      - name: Rollback on failure
        if: failure()
        run: |
          aws ecs update-service \
            --cluster ${{ env.ECS_CLUSTER }} \
            --service ${{ env.ECS_SERVICE_API }} \
            --force-new-deployment \
            --task-definition brahma-api:$(($NEW_REVISION - 1))

  # ==================== NOTIFICATIONS ====================
  notify-failure:
    needs: [deploy-production]
    runs-on: ubuntu-latest
    if: failure()
    steps:
      - name: Send Slack notification
        uses: 8398a7/action-slack@v3
        with:
          status: failure
          text: 'Production deployment FAILED! @devops-team'
          webhook_url: ${{ secrets.SLACK_WEBHOOK }}
```

---

## Scalability Considerations

### Horizontal Scaling

**Auto-scaling Policies:**

```yaml
ECS Service Auto-scaling:
  Target Tracking:
    - CPU: 70% target
    - Memory: 80% target
    - ALB Request Count: 1000 per target
  
  Scale Out:
    - Add 1 task
    - Cooldown: 60 seconds
  
  Scale In:
    - Remove 1 task
    - Cooldown: 300 seconds (cautious)
  
  Limits:
    - Min: 3 tasks
    - Max: 10 tasks (cost control)

Database Scaling:
  Read Replicas: 2 (for read-heavy operations)
  Connection Pooling: PgBouncer
  Query Optimization: Regular EXPLAIN ANALYZE
  Indexing: Strategic indexes on hot paths

Redis Scaling:
  Cluster Mode: Sharding for large datasets
  Read Replicas: For read-heavy patterns
  Eviction: LRU for memory management
```

### Vertical Scaling (When Needed)

```yaml
RDS Instance Upgrade Path:
  Current: db.r5.large (2 vCPU, 16 GB)
  Next: db.r5.xlarge (4 vCPU, 32 GB)
  Future: db.r5.2xlarge (8 vCPU, 64 GB)

ECS Task Upgrade Path:
  Current: 1 vCPU, 2 GB
  Next: 2 vCPU, 4 GB (for high load)
```

### Caching Strategy

```yaml
Redis Cache:
  - User sessions (7 days TTL)
  - API responses (5 min TTL)
  - Database query results (1 hour TTL)
  - Chatbot embeddings (permanent)

CloudFront Cache:
  - Static assets (1 year)
  - API responses (selective, with invalidation)

Application-level Cache:
  - In-memory cache for config (10 min TTL)
```

---

## Disaster Recovery & Backup

### Backup Strategy

```yaml
Database Backups:
  Automated:
    - Frequency: Daily at 3 AM UTC
    - Retention: 7 days
    - Type: Full snapshot
  
  Manual:
    - Before major deployments
    - Before schema migrations
    - Retention: 30 days

S3 Backups:
  Versioning: Enabled
  Cross-region Replication: us-west-2 (DR region)
  Lifecycle: Transition to Glacier after 90 days

Application Backups:
  Docker Images: Retained in ECR (last 10 versions)
  Configuration: Version controlled in Git
  Secrets: Backed up in Secrets Manager (encrypted)
```

### Disaster Recovery Plan

```yaml
RPO (Recovery Point Objective): 1 hour
RTO (Recovery Time Objective): 4 hours

Failure Scenarios:

1. Single AZ Failure:
   - Impact: Minimal (Multi-AZ setup)
   - Action: Automatic failover
   - RTO: < 5 minutes

2. Region Failure:
   - Impact: Full outage
   - Action: Failover to DR region (us-west-2)
   - Steps:
     1. Update Route 53 to point to DR region
     2. Promote RDS read replica to primary
     3. Scale up ECS tasks in DR region
   - RTO: 2-4 hours

3. Database Corruption:
   - Action: Point-in-time recovery
   - RTO: 1-2 hours

4. Application Bug:
   - Action: Rollback to previous version
   - RTO: 15 minutes

Testing:
  - DR drill: Quarterly
  - Backup restoration test: Monthly
  - Runbook updates: After each drill
```

---

## Monitoring & Alerting

### On-call Rotation

```yaml
PagerDuty:
  Escalation Policy:
    - Level 1: Primary on-call engineer (5 min)
    - Level 2: Secondary engineer (10 min)
    - Level 3: Engineering manager (15 min)
  
  Schedule: 24/7 rotation (weekly shifts)
  
  Severity Levels:
    - P1 (Critical): System down, immediate response
    - P2 (High): Major feature impacted, 1-hour response
    - P3 (Medium): Minor issue, next business day
    - P4 (Low): Enhancement, backlog
```

### Health Checks

```yaml
API Health Endpoint:
  Path: /health
  Checks:
    - Database connectivity
    - Redis connectivity
    - S3 accessibility
    - External API status (OpenAI, Pinecone)
  Response: { "status": "healthy", "checks": {...} }

Chatbot Health Endpoint:
  Path: /chatbot/health
  Checks:
    - Vector DB connectivity
    - LLM API status
    - Model loading status

Monitoring Frequency:
  - ALB health checks: 30 seconds
  - CloudWatch metrics: 1 minute
  - External monitoring (Pingdom): 1 minute from multiple locations
```

---

## Cost Optimization

### Monthly Cost Estimate (Production)

```yaml
Compute:
  ECS Fargate: $200 (avg 5 tasks × $40/task/month)
  
Database:
  RDS db.r5.large: $250
  Read Replica: $250
  Backup storage: $20
  
Cache:
  ElastiCache: $120
  
Storage:
  S3: $50 (500 GB)
  EBS: $30
  
Network:
  Data Transfer: $100
  CloudFront: $80
  
External Services:
  OpenAI API: $300 (usage-based)
  Pinecone: $70 (starter plan)
  Firebase: $0 (free tier)
  
Monitoring:
  CloudWatch: $50
  
Total: ~$1,520/month

Cost Optimization Strategies:
  - Use Fargate Spot for non-critical workloads (-70%)
  - Reserved Instances for RDS (-40%)
  - S3 lifecycle policies (transition to Glacier)
  - Cache aggressively to reduce API calls
  - Right-size instances based on metrics
```

---

## Conclusion

This deployment blueprint provides a production-ready infrastructure for Brahma Valley with:

1. ✅ **High Availability**: Multi-AZ deployment, auto-scaling
2. ✅ **Security**: WAF, secrets management, encryption
3. ✅ **Scalability**: Horizontal and vertical scaling paths
4. ✅ **Observability**: Comprehensive logging and monitoring
5. ✅ **Automation**: CI/CD pipeline with GitHub Actions
6. ✅ **Disaster Recovery**: Backup and failover strategies
7. ✅ **Cost Efficiency**: Optimized resource usage

The infrastructure is designed to handle growth from hundreds to thousands of concurrent users while maintaining performance, security, and reliability.
