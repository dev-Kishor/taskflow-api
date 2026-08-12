# TaskFlow API

RESTful backend service for TaskFlow Lite using Node.js and Express.

## Features
- RESTful CRUD task endpoints
- In-memory data store
- CORS
- Morgan request logging
- Helmet security headers
- Custom security middleware
- Input validation
- Centralized 404/error handling
- API rate limiting

## Setup

```bash
npm install
npm start
```

Default server: `http://localhost:5000`

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### POST body
```json
{ "text": "Learn Express" }
```

### PUT body
```json
{ "text": "Learn Express deeply", "completed": true }
```

Data is intentionally stored in memory for this assignment and resets when the server restarts.
