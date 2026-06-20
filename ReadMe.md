# Webhook Lead Receiver

An Express server that receives webhook POST requests, 
validates and persists lead data to SQLite, and exposes 
a GET endpoint to retrieve all stored leads.

Data persists across server restarts.

## What it demonstrates
- Express server setup and routing
- Webhook receiver with JSON body parsing
- Input validation with proper HTTP error codes
- SQLite persistence with better-sqlite3
- Separation of write (POST) and read (GET) endpoints

## Setup
1. Clone this repo
2. npm install
3. node index.js

## Endpoints

### POST /webhook
Receives a lead from an external system.

**Body:**
\`\`\`json
{
  "name": "Gaurav Sharma",
  "email": "gaurav@example.com",
  "source": "landing_page"
}
\`\`\`

**Responses:**
- 200 — lead saved successfully
- 400 — missing required field
- 500 — database error

### GET /leads
Returns all stored leads as JSON.

## Testing with Postman
1. Start server: `node index.js`
2. POST to `localhost:3000/webhook` with JSON body above
3. GET `localhost:3000/leads` — lead appears in response
4. Restart server, GET again — data persists

## Tech used
Node.js · Express · better-sqlite3 · Postman