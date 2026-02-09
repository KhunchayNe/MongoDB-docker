# MongoDB Sandbox

A local MongoDB development environment with Docker Compose.

## Local MongoDB Connection String

```
mongodb://admin:password@localhost:27017/?authSource=admin
```

## Quick Start

Start the local MongoDB instance and Mongo Express web interface:

```bash
docker-compose up -d
```

Mongo Express will be available at `http://localhost:8081` (admin/admin)

## Project Structure

- `docker-compose.yml` - MongoDB and Mongo Express services
- `src/index.js` - MongoDB Atlas connection test script
- `.env` - MongoDB Atlas credentials (use `.env.example` as template)
- `backups/` - Database backups

## Environment Variables

Create a `.env` file for MongoDB Atlas connection:

```bash
MONGODB_ATLAS_CONNECTION_STRING="mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority"
```

## Services

### MongoDB
- Port: 27017
- Username: admin
- Password: password
- Authentication Database: admin

### Mongo Express
- URL: http://localhost:8081
- Username: admin
- Password: admin

## Development

Test MongoDB Atlas connection:

```bash
node src/index.js
```

## Backup and Restore

Database backups are stored in the `./backups` directory.


##Genarate 50 student
```bash
docker exec -it mongodb \
mongosh \
  -u admin \
  -p password \   
  --authenticationDatabase admin \
  classdb \
  /setup-data.js
```