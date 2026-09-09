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

## Week 21: Prisma + PostgreSQL

This project has been connected to Prisma for real relational data access.

1. Make sure PostgreSQL is running locally.
2. Create a database named `fintrack`.
3. Update `.env` with your local database URL:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fintrack?schema=public"
PORT=3000
```

4. Generate Prisma client and sync the schema:

```bash
npx prisma generate
npx prisma db push
```

Optional:

```bash
npx prisma studio
```

## Postman Collection

A Postman collection is available at `postman/fintrack-week21.postman_collection.json`.

Import the file into Postman, then set the `baseUrl` variable to:

```text
http://localhost:3000
```

## Technologies

- **PostgreSQL** — relational storage with ENUM types, CHECK constraints, and foreign keys
- **NestJS 11** — modular REST API framework (TypeScript)
- **@nestjs/config** — environment variable loading for future database connection

## License

UNLICENSED — academic assignment project.
