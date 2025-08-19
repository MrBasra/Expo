# Expos Project

## Database Setup with PostgreSQL and PostGIS

This project uses PostgreSQL with PostGIS extension for geospatial data handling.

### Prerequisites

- Docker and Docker Compose installed on your system
- Node.js and npm/pnpm installed

### Getting Started

1. Clone the repository
2. Start the database using Docker Compose:

```bash
docker-compose up -d
```

This will start a PostgreSQL database with PostGIS extension enabled.

### Environment Variables

The project uses environment variables for configuration. Copy the `.env.example` files to `.env` in the project root and in the `apps/api` directory if they don't exist already.

#### Main Environment Variables

```
# Database Configuration
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=expos

# API Configuration
API_PORT=3000
API_PREFIX=api
CORS_ORIGIN=http://localhost:3001

# JWT Configuration
JWT_SECRET=your-secret-key
JWT_EXPIRATION=1d
```

### API Database Connection

The API uses TypeORM to connect to the PostgreSQL database. The connection is configured in `apps/api/src/app.module.ts` using environment variables.

### Geospatial Features

The project includes a `Location` entity that demonstrates how to use PostGIS for geospatial data:

- Store points with latitude and longitude
- Query locations by proximity
- Calculate distances between points

### Running the API

```bash
cd apps/api
npm install
npm run start:dev
```

The API will be available at http://localhost:3000/api.

### Testing the Database Connection

You can test the database connection by creating a new location:

```bash
curl -X POST http://localhost:3000/api/locations \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Location","description":"A test location","latitude":40.7128,"longitude":-74.0060}'
```

And then retrieve all locations:

```bash
curl http://localhost:3000/api/locations
```

Or find locations near a point:

```bash
curl "http://localhost:3000/api/locations/nearby?lat=40.7128&lng=-74.0060&distance=10"
```