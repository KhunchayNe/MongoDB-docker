# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a MongoDB sandbox environment for local development and testing. The project uses Docker Compose to run a local MongoDB instance with Mongo Express for database administration.

## Local Development

### Start Services

```bash
docker-compose up -d
```

This starts:
- MongoDB on port 27017
- Mongo Express web interface on http://localhost:8081

### Local MongoDB Connection

```
mongodb://admin:password@localhost:27017/?authSource=admin
```

### Test Atlas Connection

```bash
node src/index.js
```

## Architecture

### Dual Database Approach

The project supports both local development and cloud production databases:

1. **Local MongoDB** (Docker): For development and testing
   - Accessible at `localhost:27017`
   - Admin credentials: admin/password
   - Data persists in Docker volumes

2. **MongoDB Atlas**: For production/remote access
   - Connection string in `.env` file
   - Uses `.env.example` as template
   - Server API version v1 with strict mode

### Database Structure

Current databases:
- `admin` - System database
- `demo_db` - Application database with `users` and `test` collections

### Key Files

- `docker-compose.yml` - Service configuration for MongoDB and Mongo Express
- `src/index.js` - MongoDB connection test script (currently connects to Atlas)
- `.env` - Environment variables (not in git)
- `backups/` - MongoDB database backups (gitignored)

## Environment Variables

```bash
MONGODB_ATLAS_CONNECTION_STRING="mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority"
```

Copy `.env.example` to `.env` and configure.

## Data Persistence

- Local MongoDB data persists in Docker named volumes
- Database backups stored in `./backups/` directory
- Backups are excluded from git via `.gitignore`

## Dependencies

- `mongodb` v7.0.0 - Official MongoDB Node.js driver
- Docker and Docker Compose for containerized services
