# FinTrack API

FinTrack is a personal finance tracker backend — similar to Mint or Money Lover — that helps people understand where their money goes. Users register accounts (cash, bank, or e-wallet), record every transaction against those accounts, and tag each one with a category so they can see income versus spending over time. This milestone sets up the PostgreSQL schema, sample data, analytical queries, and a NestJS API skeleton with mock endpoints shaped exactly like the database columns.

## Entity-Relationship Diagram

![FinTrack ERD](./docs/erd.svg)

## Project Structure

```
fintrack-api/
├── db/
│   ├── schema.sql      # DDL — tables, enums, constraints
│   ├── seed.sql        # Sample users, accounts, categories, transactions
│   └── queries.sql     # 8 analytical queries
├── docs/
│   └── erd.svg         # ERD diagram (vector, renders in all browsers)
├── src/                # NestJS application
└── README.md
```

## API Endpoints (mock data)

| Method | Path             | Description                    |
|--------|------------------|--------------------------------|
| GET    | `/users`         | List all users                 |
| GET    | `/accounts`      | List all accounts              |
| GET    | `/categories`    | List all categories            |
| GET    | `/transactions`  | List all transactions          |

## Run the NestJS Project Locally

```bash
# Install dependencies
npm install

# Copy environment template (optional this week)
cp .env.example .env

# Start in watch mode
npm run start:dev
```

The API runs at `http://localhost:3000`. Try:

- `http://localhost:3000/users`
- `http://localhost:3000/accounts`
- `http://localhost:3000/categories`
- `http://localhost:3000/transactions`

## Run the SQL Files (PostgreSQL)

Prerequisites: PostgreSQL installed and running locally.

```bash
# 1. Create the database
createdb -U postgres fintrack

# 2. Apply schema (tables, enums, constraints)
psql -U postgres -d fintrack -f db/schema.sql

# 3. Load seed data
psql -U postgres -d fintrack -f db/seed.sql

# 4. Run sample queries
psql -U postgres -d fintrack -f db/queries.sql
```

On Windows (PowerShell), if `createdb` is not in PATH, use `psql` directly:

```powershell
psql -U postgres -c "CREATE DATABASE fintrack;"
psql -U postgres -d fintrack -f db/schema.sql
psql -U postgres -d fintrack -f db/seed.sql
psql -U postgres -d fintrack -f db/queries.sql
```

Update `DATABASE_URL` in `.env` to match your local Postgres credentials when you connect Prisma in Week 21.

## Technologies

- **PostgreSQL** — relational storage with ENUM types, CHECK constraints, and foreign keys
- **NestJS 11** — modular REST API framework (TypeScript)
- **@nestjs/config** — environment variable loading for future database connection

## License

UNLICENSED — academic assignment project.
