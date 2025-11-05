# StayMate Backend

Backend server for StayMate application built with Node.js, Express, and MongoDB.

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/staymate
NODE_ENV=development
```

## Running the Server

```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

## Seeding Database

```bash
npm run seed
```

This will populate the database with dummy PG listings and roommate posts.

## API Endpoints

See main README.md for API documentation.

## Project Structure

- `models/` - MongoDB schemas
- `routes/` - API route handlers
- `server.js` - Main server file
- `seed.js` - Database seeding script
