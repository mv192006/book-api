# Book API – RESTful Web Service (Node.js, Express, MongoDB)

CRUD API for managing books, with Mongoose schema validation, express-validator request validation,
centralized error handling, pagination/filtering/sorting, and a ready-to-import Postman collection.

## Project Structure
```
book-api/
├── server.js                  # Entry point: loads env, connects DB, starts server
├── src/
│   ├── app.js                 # Express app, middleware, routes
│   ├── config/db.js           # MongoDB connection
│   ├── models/Book.js         # Mongoose schema
│   ├── controllers/           # CRUD logic
│   ├── routes/                # REST routes
│   └── middleware/            # validation + error handling
└── postman/BookAPI.postman_collection.json
```

## Run Locally
```bash
npm install
cp .env.example .env      # edit MONGO_URI if needed
npm run dev               # or: npm start
```
Requires Node 18+ and MongoDB (local or Atlas).

## REST Endpoints
| Method | Endpoint          | Description              | Success | Errors        |
|--------|-------------------|--------------------------|---------|---------------|
| POST   | /api/books        | Create a book            | 201     | 400, 409      |
| GET    | /api/books        | List (filter/sort/page)  | 200     | -             |
| GET    | /api/books/:id    | Get one book             | 200     | 400, 404      |
| PUT    | /api/books/:id    | Update a book            | 200     | 400, 404, 409 |
| DELETE | /api/books/:id    | Delete a book            | 200     | 400, 404      |

**Query params for GET /api/books:** `genre`, `author`, `search` (title), `inStock`, `sort` (e.g. `-price,title`), `page`, `limit`.

**Sample body (POST):**
```json
{ "title": "Clean Code", "author": "Robert C. Martin", "isbn": "9780132350884",
  "genre": "Technology", "price": 899.5, "publishedYear": 2008, "inStock": true }
```

## Testing with Postman
1. Postman -> Import -> `postman/BookAPI.postman_collection.json`
2. Collection variable `baseUrl` = `http://localhost:5000` (change to the deployed URL later).
3. Run requests 1 to 9 in order (or use Collection Runner). Request 1 stores `bookId` automatically.
   Request 9 (duplicate ISBN) needs a book with that ISBN to exist: send request 1 again, then request 9.
4. Take screenshots of each request/response and the test results for your report.

## Deployment (Render + MongoDB Atlas)
**A. Database (MongoDB Atlas)**
1. Create a free M0 cluster at cloud.mongodb.com.
2. Database Access: add a user (username/password).
3. Network Access: allow `0.0.0.0/0` (needed for Render).
4. Connect -> Drivers -> copy the URI, e.g.
   `mongodb+srv://<user>:<pass>@cluster0.xxxx.mongodb.net/bookdb?retryWrites=true&w=majority`

**B. Push to GitHub**
```bash
git init && git add . && git commit -m "Book API"
git branch -M main
git remote add origin https://github.com/<you>/book-api.git
git push -u origin main
```

**C. Deploy on Render** (render.com -> New -> Web Service)
- Connect the GitHub repo
- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `MONGO_URI` = Atlas URI, `NODE_ENV` = `production`
- Deploy. You get a URL like `https://book-api-xxxx.onrender.com`

Re-run the Postman collection with `baseUrl` set to the Render URL. (Railway or Azure App Service work the same way.)

## Concepts Demonstrated
- REST principles: resource-based URLs, HTTP verbs, proper status codes, JSON, stateless
- Mongoose: schema, validators, enum, defaults, unique index, timestamps
- Validation at two layers (express-validator + Mongoose `runValidators`)
- Centralized error handler (CastError, ValidationError, duplicate key 11000, bad JSON, 404)
- Security basics: Helmet, CORS, env-based secrets
