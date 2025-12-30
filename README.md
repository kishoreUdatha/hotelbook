# Hotel & Restaurant Booking System

A comprehensive full-stack booking platform built with modern technologies, featuring microservices architecture, secure authentication, and real-time availability management.

## 🚀 Features

### Core Features
- **User Management**: Registration, login, email verification, password reset
- **Hotel Booking**: Search, filter, real-time availability, multiple room booking
- **Restaurant Booking**: Table reservations, menu browsing, time slot management
- **Payment Processing**: Secure Stripe integration, multiple payment methods
- **Reviews & Ratings**: User reviews, verified bookings, rating system
- **Loyalty Program**: Points accumulation, tier-based benefits
- **Admin Dashboard**: Analytics, user management, booking oversight

### Advanced Features
- **AI Recommendations**: Machine learning-powered personalized suggestions
- **Multi-language Support**: 10+ languages
- **Multi-currency**: Real-time currency conversion
- **Virtual Tours**: 360° property views, AR room preview
- **Real-time Notifications**: Email, SMS, push notifications
- **Advanced Analytics**: Revenue forecasting, occupancy analytics

## 🏗️ Architecture

### Microservices
- **API Gateway**: Request routing, authentication, rate limiting
- **User Service**: Authentication, user management
- **Hotel Service**: Hotel listings, room management
- **Restaurant Service**: Restaurant listings, table management
- **Booking Service**: Booking creation, modification, cancellation
- **Payment Service**: Payment processing, refunds, invoices
- **Notification Service**: Email, SMS, push notifications
- **Search Service**: Elasticsearch-powered search
- **Review Service**: Reviews, ratings, moderation
- **Analytics Service**: Data analytics, reporting

### Technology Stack

#### Frontend
- **Framework**: React 18 + Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Data Fetching**: React Query
- **UI Components**: Material-UI / Ant Design

#### Backend
- **Runtime**: Node.js 20 LTS
- **Framework**: Express.js
- **Language**: JavaScript (ES6+)
- **API**: RESTful + GraphQL
- **Real-time**: Socket.io

#### Databases
- **Primary**: PostgreSQL 16 (ACID transactions)
- **NoSQL**: MongoDB 7 (reviews, logs)
- **Cache**: Redis 7 (sessions, rate limiting)
- **Search**: Elasticsearch 8 (full-text search)

#### DevOps & Infrastructure
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **CI/CD**: GitHub Actions
- **Cloud**: AWS / Azure / GCP
- **Monitoring**: Prometheus + Grafana
- **Logging**: ELK Stack

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v20.x or higher
- **npm**: v10.x or higher (or yarn)
- **Docker**: v24.x or higher
- **Docker Compose**: v2.x or higher
- **Git**: Latest version

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/hotel-restaurant-booking.git
cd hotel-restaurant-booking
```

### 2. Start Infrastructure with Docker

```bash
# Start all services (PostgreSQL, MongoDB, Redis, Elasticsearch)
docker-compose up -d

# Verify all services are running
docker-compose ps

# View logs
docker-compose logs -f
```

### 3. Setup User Service

```bash
# Navigate to user service
cd backend/services/user-service

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env and configure your settings
nano .env  # or use your preferred editor

# Start the service
npm run dev
```

### 4. Access the Application

Once all services are running:

- **User Service API**: http://localhost:3001
- **PostgreSQL**: localhost:5432
- **MongoDB**: localhost:27017
- **Redis**: localhost:6379
- **Elasticsearch**: http://localhost:9200
- **pgAdmin**: http://localhost:5050 (admin@bookingsystem.com / admin123)
- **Mongo Express**: http://localhost:8081 (admin / admin123)

## 📚 API Documentation

### Health Check

```bash
GET http://localhost:3001/health
```

### Authentication Endpoints

#### Register
```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

#### Login
```bash
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### Get Profile
```bash
GET /api/v1/users/profile
Authorization: Bearer {your_access_token}
```

For complete API documentation, see [API Documentation](./Phase1-Planning-Design/07-API-Documentation.html)

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test -- auth.test.js
```

## 📁 Project Structure

```
hotel-restaurant-booking/
├── Phase1-Planning-Design/          # Complete planning documents
│   ├── 01-Requirements-Analysis.html
│   ├── 02-Market-Research-Competitor-Analysis.html
│   ├── 03-System-Architecture.html
│   ├── 04-Database-Schema.html
│   ├── 05-UI-UX-Wireframes-Design-System.html
│   ├── 06-Technical-Documentation.html
│   └── 07-API-Documentation.html
│
├── backend/
│   ├── services/
│   │   ├── user-service/             # ✅ COMPLETE
│   │   ├── hotel-service/            # 🚧 In Progress
│   │   ├── restaurant-service/
│   │   ├── booking-service/
│   │   ├── payment-service/
│   │   └── api-gateway/
│   └── shared/                        # Shared utilities
│
├── frontend/                          # React application
├── database/                          # Migrations & seeds
├── infrastructure/                    # Kubernetes configs
├── docs/                              # Additional documentation
├── docker-compose.yml                 # Docker services configuration
└── README.md
```

## 🔧 Environment Variables

Create a `.env` file in each service directory:

```env
# Application
NODE_ENV=development
PORT=3001

# Database
DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/booking_db

# JWT
JWT_SECRET=your_super_secret_jwt_key
REFRESH_TOKEN_SECRET=your_refresh_token_secret
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Email (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
FROM_EMAIL=noreply@bookingsystem.com

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis123
```

## 🚀 Development Workflow

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "feat: add your feature description"

# Push to remote
git push origin feature/your-feature-name

# Create pull request on GitHub
```

### Commit Convention

Format: `<type>(<scope>): <subject>`

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Build process or auxiliary tool changes

## 📊 Current Progress

### Phase 1: Planning & Design ✅ 100% Complete
- Requirements analysis
- Market research & competitor analysis
- System architecture design
- Database schema design
- UI/UX wireframes & design system
- Technical documentation
- API documentation

### Phase 2: Core Development 🚧 30% Complete
- ✅ Project structure setup
- ✅ User service (authentication) - **COMPLETE**
  - User registration with email verification
  - Login with JWT tokens
  - Token refresh mechanism
  - Password reset flow
  - Profile management
  - User CRUD operations (admin)
- ✅ Docker configuration - **COMPLETE**
- 🚧 Hotel service - In Progress
- ⏳ Restaurant service - Pending
- ⏳ Booking service - Pending
- ⏳ Payment service - Pending
- ⏳ Frontend application - Pending

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Project Manager**: [Name]
- **Lead Developer**: [Name]
- **Backend Developers**: [Names]
- **Frontend Developers**: [Names]
- **UI/UX Designer**: [Name]
- **DevOps Engineer**: [Name]

## 📧 Contact

For questions or support, please contact:
- Email: support@bookingsystem.com
- Website: https://bookingsystem.com

## 🙏 Acknowledgments

- [Express.js](https://expressjs.com/)
- [React](https://reactjs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [MongoDB](https://www.mongodb.com/)
- [Docker](https://www.docker.com/)
- All other open-source libraries and tools used in this project

---

**Made with ❤️ by the Booking System Team**
