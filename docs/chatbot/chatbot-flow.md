# Brahma Valley - AI Chatbot Architecture & Flow

## Overview

The Brahma Valley AI Chatbot provides intelligent, context-aware assistance to students, faculty, and administrators. It leverages RAG (Retrieval-Augmented Generation) to deliver accurate, personalized responses based on institutional knowledge, course materials, and user-specific data.

## Chatbot Interaction Flow Diagram

```mermaid
flowchart TB
    START([User Initiates Chat])
    
    START --> LANG{Language<br/>Detection}
    LANG -->|English| EN[Set Language: EN]
    LANG -->|Hindi| HI[Set Language: HI]
    LANG -->|Other| OTHER[Set Language: User Pref]
    
    EN --> SESSION[Create/Resume Session]
    HI --> SESSION
    OTHER --> SESSION
    
    SESSION --> INPUT[User Input Received]
    
    INPUT --> PREPROCESS[Preprocessing Layer]
    PREPROCESS --> |Clean & Normalize| INTENT[Intent Classification]
    
    INTENT --> INTENT_TYPE{Intent Type}
    
    INTENT_TYPE -->|Greeting/Chitchat| CHITCHAT[Simple Response Generator]
    INTENT_TYPE -->|FAQ| FAQ_FLOW[FAQ Retrieval]
    INTENT_TYPE -->|Personalized Query| PERSONALIZED[Personalized Data Query]
    INTENT_TYPE -->|Complex/Multi-step| RAG_FLOW[RAG Pipeline]
    INTENT_TYPE -->|Unclear| CLARIFY[Request Clarification]
    
    FAQ_FLOW --> VECTOR_SEARCH[Vector Database Search]
    VECTOR_SEARCH --> |Pinecone/Weaviate| EMBEDDINGS[(Knowledge Base<br/>Embeddings)]
    
    RAG_FLOW --> CONTEXT_BUILD[Context Building]
    CONTEXT_BUILD --> |User Profile| USER_DB[(User Data)]
    CONTEXT_BUILD --> |Academic Data| ACADEMIC_DB[(Academic Records)]
    CONTEXT_BUILD --> |Knowledge Base| EMBEDDINGS
    
    PERSONALIZED --> AUTH_CHECK{User<br/>Authenticated?}
    AUTH_CHECK -->|No| AUTH_PROMPT[Request Login]
    AUTH_CHECK -->|Yes| ROLE_CHECK{User Role}
    
    ROLE_CHECK -->|Student| STUDENT_QUERY[Student Data Query]
    ROLE_CHECK -->|Faculty| FACULTY_QUERY[Faculty Data Query]
    ROLE_CHECK -->|Admin| ADMIN_QUERY[Admin Data Query]
    
    STUDENT_QUERY --> DB_FETCH[Fetch from PostgreSQL]
    FACULTY_QUERY --> DB_FETCH
    ADMIN_QUERY --> DB_FETCH
    
    DB_FETCH --> PERSONALIZED_CONTEXT[Build Personalized Context]
    
    VECTOR_SEARCH --> RELEVANCE_SCORE{Relevance<br/>Score}
    RELEVANCE_SCORE -->|High >0.8| CONFIDENT[Confident Response]
    RELEVANCE_SCORE -->|Medium 0.5-0.8| AUGMENT[Augment with LLM]
    RELEVANCE_SCORE -->|Low <0.5| ESCALATE_DECISION{Escalate?}
    
    CONTEXT_BUILD --> LLM[LLM Processing]
    PERSONALIZED_CONTEXT --> LLM
    AUGMENT --> LLM
    
    LLM --> |OpenAI GPT-4| GENERATE[Response Generation]
    
    CONFIDENT --> TRANSLATE{Translation<br/>Needed?}
    GENERATE --> TRANSLATE
    CHITCHAT --> TRANSLATE
    
    TRANSLATE -->|Yes| TRANSLATE_SERVICE[Translation Service]
    TRANSLATE -->|No| FORMAT[Format Response]
    TRANSLATE_SERVICE --> FORMAT
    
    FORMAT --> CONFIDENCE_CHECK{Confidence<br/>Score}
    CONFIDENCE_CHECK -->|High >0.7| SEND_RESPONSE[Send Response to User]
    CONFIDENCE_CHECK -->|Low <0.7| ADD_DISCLAIMER[Add Uncertainty Note]
    
    ADD_DISCLAIMER --> SEND_RESPONSE
    
    ESCALATE_DECISION -->|Yes| ESCALATE[Escalate to Admin]
    ESCALATE_DECISION -->|No| FALLBACK[Fallback Response]
    
    ESCALATE --> TICKET[Create Support Ticket]
    TICKET --> NOTIFY_ADMIN[Notify Admin]
    NOTIFY_ADMIN --> FALLBACK
    
    FALLBACK --> SEND_RESPONSE
    
    SEND_RESPONSE --> LOG[Log Interaction]
    LOG --> FEEDBACK{Request<br/>Feedback}
    
    FEEDBACK -->|Positive| FEEDBACK_DB[(Feedback Store)]
    FEEDBACK -->|Negative| IMPROVE[Trigger Improvement]
    FEEDBACK -->|None| END_SESSION{Continue?}
    
    IMPROVE --> FEEDBACK_DB
    FEEDBACK_DB --> END_SESSION
    
    END_SESSION -->|Yes| INPUT
    END_SESSION -->|No| CLOSE([End Session])
    
    CLARIFY --> SEND_RESPONSE
    AUTH_PROMPT --> SEND_RESPONSE
```

## RAG Pipeline Details

### 1. Query Processing

#### Input Processing
```
User Query → Language Detection → Tokenization → Embedding Generation
```

**Steps:**
1. **Language Detection**: Identify user's language (English, Hindi, or regional)
2. **Text Normalization**: Remove special characters, normalize whitespace
3. **Tokenization**: Break query into tokens
4. **Embedding Generation**: Convert to vector using embedding model
   - Model: OpenAI `text-embedding-ada-002` or local alternative
   - Dimension: 1536-dimensional vectors

#### Intent Classification
- **Greeting**: "Hello", "Hi", "Good morning"
- **FAQ**: "What is the exam schedule?", "How do I submit assignment?"
- **Personalized**: "Show my attendance", "What are my marks?"
- **Academic**: "Explain concept X", "Help with subject Y"
- **Administrative**: "Fee payment", "Certificate request"

### 2. Knowledge Retrieval

#### Vector Database Search
```python
# Pseudo-code for vector search
query_embedding = generate_embedding(user_query)
results = pinecone.query(
    vector=query_embedding,
    top_k=5,
    namespace=f"institution_{institution_id}",
    filter={
        "language": user_language,
        "type": intent_type
    }
)
```

#### Data Sources
1. **Knowledge Base Articles**
   - FAQs
   - Course materials
   - Institutional policies
   - Exam guidelines

2. **Academic Records**
   - Course syllabi
   - Lecture notes
   - Assignment descriptions
   - Historical queries

3. **User Context**
   - User role (student/faculty/admin)
   - Department
   - Enrolled courses
   - Recent interactions

### 3. Context Building

#### Context Window Composition
```
[System Prompt]
+ [User Profile Context]
+ [Retrieved Knowledge (Top 3-5 chunks)]
+ [Conversation History (Last 5 messages)]
+ [Current Query]
```

**Context Priority:**
1. User-specific data (highest priority)
2. Recent conversation context
3. Retrieved knowledge base articles
4. General institutional information

### 4. LLM Processing

#### Model Configuration
- **Primary Model**: OpenAI GPT-4 (for complex queries)
- **Fallback Model**: GPT-3.5-turbo (for simple queries, cost optimization)
- **Local Model**: Fine-tuned open-source model (offline scenarios)

#### Prompt Engineering
```
System Prompt:
You are Brahma Valley's AI assistant. You help students, faculty, and staff with:
- Academic queries (courses, assignments, exams)
- Administrative tasks (attendance, fees, certificates)
- General institutional information

Guidelines:
- Be concise and accurate
- Use user's preferred language
- Cite sources when applicable
- Admit uncertainty when confidence is low
- Escalate complex issues to human support

User Context: {role}, {department}, {year}
```

#### Response Generation Parameters
```javascript
{
  model: "gpt-4",
  temperature: 0.3,  // Low temperature for factual accuracy
  max_tokens: 500,
  top_p: 0.9,
  presence_penalty: 0.1,
  frequency_penalty: 0.1
}
```

### 5. Multilingual Support

#### Supported Languages
1. **English** (en) - Primary
2. **Hindi** (hi) - Secondary
3. **Regional Languages**: Configurable per institution
   - Marathi (mr)
   - Tamil (ta)
   - Telugu (te)
   - Bengali (bn)

#### Translation Flow
```mermaid
flowchart LR
    INPUT[User Input in Hindi] --> DETECT[Language Detection]
    DETECT --> TRANSLATE_EN[Translate to English]
    TRANSLATE_EN --> PROCESS[Process with LLM]
    PROCESS --> RESPONSE_EN[English Response]
    RESPONSE_EN --> TRANSLATE_BACK[Translate to Hindi]
    TRANSLATE_BACK --> OUTPUT[Hindi Response]
```

#### Translation Services
- **Primary**: OpenAI GPT-4 (with translation prompt)
- **Alternative**: Google Cloud Translation API
- **Fallback**: Local translation models (MarianMT)

### 6. Personalization

#### User Profile Enrichment
```javascript
const userContext = {
  userId: "uuid",
  role: "student",
  name: "John Doe",
  studentId: "STU001",
  department: "Computer Science",
  year: 3,
  semester: 5,
  enrolledSubjects: ["CS301", "CS302", "CS303"],
  recentAttendance: { percentage: 85 },
  upcomingAssignments: 3,
  pendingFees: false
};
```

#### Personalized Query Examples

**Query**: "What's my attendance?"
**Context**: User = Student, ID = STU001
**Response**: 
```
Your current attendance across all subjects is 85%. Here's the breakdown:
- Data Structures: 92% (23/25 classes)
- Algorithms: 80% (20/25 classes)
- Database Systems: 84% (21/25 classes)

Note: You need at least 75% attendance for exam eligibility. ✅
```

**Query**: "Show my pending assignments"
**Context**: User = Student, Enrolled in CS301, CS302
**Response**:
```
You have 2 pending assignments:

1. CS301 - Data Structures Assignment 3
   Topic: Binary Search Trees
   Due: Dec 20, 2024 (5 days left)
   Max Marks: 20

2. CS302 - Algorithms Lab Report
   Topic: Sorting Algorithms Analysis
   Due: Dec 22, 2024 (7 days left)
   Max Marks: 15
```

### 7. Fallback & Escalation Logic

#### Confidence Scoring
```python
def calculate_confidence(response_data):
    factors = {
        'vector_similarity': response_data.similarity_score * 0.4,
        'llm_confidence': response_data.llm_logprob * 0.3,
        'context_relevance': response_data.context_score * 0.2,
        'query_clarity': response_data.clarity_score * 0.1
    }
    return sum(factors.values())
```

#### Escalation Triggers
1. **Low Confidence**: Score < 0.5
2. **Complex Query**: Multi-step reasoning required
3. **Personal Issue**: Requires human empathy
4. **Technical Problem**: System errors
5. **Policy Exception**: Requires administrative approval

#### Escalation Flow
```
Low Confidence Detected
    ↓
Create Support Ticket
    ↓
Notify Available Admin
    ↓
Provide Ticket Reference to User
    ↓
Admin Reviews & Responds
    ↓
User Notified of Resolution
```

### 8. Admin Knowledge Base Management

#### KB Article Lifecycle

```mermaid
flowchart TB
    CREATE[Admin Creates Article]
    CREATE --> DRAFT[Draft Status]
    DRAFT --> REVIEW[Review by Admin]
    REVIEW --> APPROVE{Approved?}
    APPROVE -->|Yes| EMBED[Generate Embeddings]
    APPROVE -->|No| REVISION[Request Revisions]
    REVISION --> DRAFT
    EMBED --> INDEX[Index in Vector DB]
    INDEX --> PUBLISH[Publish Article]
    PUBLISH --> ACTIVE[Active in Chatbot]
    ACTIVE --> ANALYTICS[Track Usage Analytics]
    ANALYTICS --> UPDATE{Needs Update?}
    UPDATE -->|Yes| DRAFT
    UPDATE -->|No| ACTIVE
```

#### Admin Interface Features
1. **Article Management**
   - Create/Edit/Delete articles
   - Organize into categories
   - Tag for better searchability
   - Set language variants

2. **Analytics Dashboard**
   - Most asked questions
   - Low confidence queries
   - Escalation patterns
   - User satisfaction scores

3. **Training & Improvement**
   - Review chatbot responses
   - Approve/Reject responses
   - Add to knowledge base
   - Update embeddings

4. **Bulk Operations**
   - Import FAQs from CSV
   - Export conversations
   - Batch update articles
   - Regenerate embeddings

### 9. Conversation Context Management

#### Session Storage (Redis)
```javascript
{
  sessionId: "sess_123abc",
  userId: "user_456def",
  conversationHistory: [
    { role: "user", content: "What's my attendance?", timestamp: "..." },
    { role: "assistant", content: "Your attendance is 85%...", timestamp: "..." }
  ],
  contextVariables: {
    lastQueryIntent: "personalized_query",
    discussedSubjects: ["CS301", "CS302"],
    escalationAttempts: 0
  },
  expiresAt: "2024-12-15T18:00:00Z"
}
```

#### Context Retention
- **Short-term**: Last 5 message pairs in active session
- **Long-term**: Store in PostgreSQL for analytics
- **Expiration**: Sessions expire after 30 minutes of inactivity

### 10. Performance Optimization

#### Caching Strategy
1. **FAQ Cache**: Cache common questions/answers (Redis)
2. **Embedding Cache**: Cache generated embeddings
3. **User Context Cache**: Cache user profile data (5 min TTL)
4. **Response Cache**: Cache identical queries (1 hour TTL)

#### Load Balancing
- Multiple chatbot service instances
- Round-robin distribution
- Sticky sessions for conversation continuity

#### Cost Optimization
```python
def select_model(query_complexity, user_tier):
    if query_complexity == "simple" or user_tier == "free":
        return "gpt-3.5-turbo"  # Cost-effective
    elif query_complexity == "moderate":
        return "gpt-3.5-turbo-16k"
    else:
        return "gpt-4"  # Premium responses
```

## Integration Points

### 1. Main Backend API
- User authentication validation
- Fetch user profile and academic data
- Create support tickets
- Send notifications

### 2. PostgreSQL Database
- Query student/faculty records
- Retrieve attendance, marks, assignments
- Store conversation logs
- Manage KB articles

### 3. Vector Database (Pinecone/Weaviate)
- Semantic search for knowledge retrieval
- Store document embeddings
- Filter by namespace/metadata

### 4. OpenAI API
- Generate embeddings
- LLM completion requests
- Function calling for data retrieval

### 5. Firebase Cloud Messaging
- Send push notifications for admin responses
- Alert users of escalated tickets

## Security & Privacy

### Data Protection
1. **PII Masking**: Mask sensitive data in logs
2. **Access Control**: RBAC for KB management
3. **Audit Logs**: Track all admin actions
4. **Data Retention**: 90-day conversation history limit

### Rate Limiting
- 50 messages per user per hour
- 10 concurrent sessions per user
- Cooldown period for abuse prevention

## Monitoring & Metrics

### Key Metrics
1. **Response Time**: Target < 2 seconds
2. **Accuracy**: User satisfaction > 80%
3. **Escalation Rate**: Target < 10%
4. **Resolution Rate**: Target > 90%
5. **Uptime**: Target 99.9%

### Logging
- All queries and responses
- Confidence scores
- Escalations
- Error traces
- Performance metrics

## Future Enhancements

1. **Voice Input/Output**: Speech-to-text and text-to-speech
2. **Proactive Assistance**: Anticipate user needs (exam reminders, deadline alerts)
3. **Learning from Feedback**: Continuous model improvement
4. **Multi-modal**: Support images (diagrams, handwritten queries)
5. **Sentiment Analysis**: Detect frustration and escalate proactively
6. **Integration with LMS**: Direct integration with learning management systems
