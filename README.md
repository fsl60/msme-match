# MSME Investor–Business Matching Platform (MVP)

Minimal full-stack MVP where:
- Investors register, create a profile, and search businesses.
- MSMEs register, create a profile, and search investors.

Backend: Spring Boot (REST, JPA, PostgreSQL, JWT) in `backend/`  
Frontend: React + Vite + TypeScript in `frontend/`

---

## 1. Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+ and npm (or pnpm/yarn)
- PostgreSQL running locally

Create a PostgreSQL database (default name in config is `msmematch`) and update credentials if needed.

---

## 2. Backend – Run Instructions

From the project root:

```bash
cd backend
mvn spring-boot:run
```

Default configuration (see `backend/src/main/resources/application.properties`):

- URL: `http://localhost:8080`
- DB URL: `jdbc:postgresql://localhost:5432/msmematch`
- Username/password: `postgres` / `postgres` (change as needed)

---

## 3. Frontend – Run Instructions

In another terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

Vite dev server (default): `http://localhost:5173`

---

## 4. Example API Calls (cURL)

All API endpoints are prefixed with `/api`. The examples assume `http://localhost:8080`.

### 4.1 Register Investor

```bash
curl -X POST http://localhost:8080/api/auth/register/investor \
  -H "Content-Type: application/json" \
  -d '{
    "email": "investor@example.com",
    "password": "password123",
    "name": "Jane Investor",
    "investmentRangeMin": 10000,
    "investmentRangeMax": 50000,
    "preferredIndustries": "Fintech, Retail",
    "preferredLocation": "Nairobi",
    "riskAppetite": "MEDIUM",
    "investmentThesis": "I like early-stage African fintech with strong unit economics."
  }'
```

### 4.2 Register Business

```bash
curl -X POST http://localhost:8080/api/auth/register/business \
  -H "Content-Type: application/json" \
  -d '{
    "email": "founder@example.com",
    "password": "password123",
    "businessName": "PayFlow Africa",
    "industry": "Fintech",
    "location": "Nairobi",
    "fundingRequired": 30000,
    "revenueRange": "10k-20k MRR",
    "stage": "EARLY",
    "businessDescription": "Subscription-based payments infrastructure for SMEs in East Africa."
  }'
```

Both registration endpoints return a JWT token:

```json
{
  "token": "<JWT_TOKEN>",
  "role": "INVESTOR" // or BUSINESS
}
```

Use this token in the `Authorization` header for search requests.

### 4.3 Login

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "investor@example.com",
    "password": "password123"
  }'
```

### 4.4 Investor → Search Businesses

```bash
curl -X POST http://localhost:8080/api/search/businesses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <JWT_TOKEN_FROM_INVESTOR>" \
  -d '{
    "industry": "Fintech",
    "location": "Nairobi"
  }'
```

### 4.5 Business → Search Investors

```bash
curl -X POST http://localhost:8080/api/search/investors \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <JWT_TOKEN_FROM_BUSINESS>" \
  -d '{
    "industry": "Fintech"
  }'
```

Both search endpoints return simple JSON arrays of matching profiles with the key fields needed in the UI.

