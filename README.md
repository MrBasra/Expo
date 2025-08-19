# Expos Monorepo Project

## Overview

This is a comprehensive monorepo setup for the Expos project, featuring a modern development workflow with automated CI/CD, code quality tools, and multiple applications.

## Project Structure

- **`apps/api`** - NestJS backend API with PostgreSQL and PostGIS
- **`apps/web`** - Next.js web application
- **`expos/`** - Main Expos Next.js application
- **`packages/shared`** - Shared TypeScript utilities and types

## Features

- 🏗️ **Monorepo Architecture** - Organized workspace with pnpm
- 🔧 **Modern Tooling** - Biome for linting/formatting, Prettier for code style
- 🚀 **CI/CD Pipeline** - GitHub Actions with automated testing and quality checks
- 🗄️ **Database** - PostgreSQL with PostGIS for geospatial data
- 🔒 **Type Safety** - Full TypeScript support across all packages
- 📱 **Multi-Platform** - Web and mobile-ready applications

## Prerequisites

- Node.js 18+ and pnpm installed
- Docker and Docker Compose for database
- Git for version control

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expos
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the database**
   ```bash
   docker-compose up -d
   ```

4. **Set up environment variables**
   Copy `.env.example` files to `.env` in project root and `apps/api`

5. **Run development servers**
   ```bash
   pnpm dev
   ```

## Development Workflow

### Available Scripts

- `pnpm dev` - Start all development servers
- `pnpm build` - Build all packages
- `pnpm lint` - Run Biome linting
- `pnpm lint:fix` - Fix linting issues
- `pnpm format` - Format code with Biome
- `pnpm typecheck` - Run TypeScript checks

### Code Quality

This project uses:
- **Biome** for fast linting and formatting
- **Prettier** for consistent code style
- **Husky** for Git hooks
- **lint-staged** for pre-commit checks

### CI/CD Pipeline

The GitHub Actions workflow automatically:
- Runs linting and formatting checks
- Performs TypeScript type checking
- Builds and tests all packages
- Runs security audits
- Enforces quality gates

## Database Setup

### PostgreSQL with PostGIS

The API uses PostgreSQL with PostGIS extension for geospatial features:

```bash
# Database Configuration
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=expos
```

### Geospatial Features

- Store and query location data
- Proximity searches
- Distance calculations
- Geographic indexing

## API Usage

### Running the API

```bash
cd apps/api
pnpm install
pnpm run start:dev
```

API available at: `http://localhost:3000/api`

### Example Requests

**Create Location:**
```bash
curl -X POST http://localhost:3000/api/locations \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Location","description":"A test location","latitude":40.7128,"longitude":-74.0060}'
```

**Get All Locations:**
```bash
curl http://localhost:3000/api/locations
```

**Find Nearby Locations:**
```bash
curl "http://localhost:3000/api/locations/nearby?lat=40.7128&lng=-74.0060&distance=10"
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run quality checks: `pnpm lint && pnpm typecheck`
5. Commit your changes
6. Push and create a Pull Request

The CI/CD pipeline will automatically run all checks on your PR.

## License

This project is licensed under the MIT License.
