# 🔐 Authentication & Todo Backend API

This is a backend API built using **Node.js, Express, MongoDB, and JWT authentication**.
It provides user authentication (signup/signin) and a protected Todo system.

---

## 🚀 Features

* User Signup with validation
* Secure password hashing using bcrypt
* User Signin with JWT token generation
* Protected routes using authentication middleware
* Create and fetch user-specific todos
* MongoDB integration using Mongoose

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT (JSON Web Tokens)
* bcrypt (password hashing)
* Zod (input validation)

---

## 🔑 Authentication Flow

* User signs up → password is hashed and stored
* User signs in → receives a JWT token
* Token must be sent in headers to access protected routes
* Middleware verifies token and extracts user ID

---

## 📡 API Endpoints

### 🔹 Signup

**POST** `/signup`

* Validates input using Zod
* Hashes password before storing 

**Body:**

```json
{
  "email": "user@example.com",
  "password": "12345",
  "name": "Aryan"
}
```

---

### 🔹 Signin

**POST** `/signin`

* Verifies credentials
* Returns JWT token on success 

**Response:**

```json
{
  "token": "your_jwt_token"
}
```

---

### 🔹 Create Todo (Protected)

**POST** `/todo`

* Requires JWT token in headers
* Creates a todo linked to the authenticated user 

**Headers:**

```
token: your_jwt_token
```

**Body:**

```json
{
  "title": "Learn backend",
  "done": false
}
```

---

### 🔹 Get Todos (Protected)

**GET** `/todos`

* Returns all todos for the logged-in user 

---

## 🗄️ Database Models

### User Model

* email (unique)
* password (hashed)
* name 

### Todo Model

* title
* done (boolean)
* userId (reference to user) 

---

## ⚙️ Setup & Run

1. Install dependencies:

```bash
npm install
```

2. Add your MongoDB connection string:

```js
mongoose.connect("your_connection_string")
```

3. Add a JWT secret:

```js
const JWT_SECRET = "your_secret"
```

4. Run the server:

```bash
node index.js
```

Server runs on:

```
http://localhost:3000
```

---

## ⚠️ Notes

* JWT secret is currently empty → must be set before production
* No token expiry implemented
* Basic error handling (can be improved)
* No frontend included

---

## 📌 Learning Concepts Covered

* REST API design
* Authentication using JWT
* Middleware in Express
* MongoDB schema & models
* Password hashing
* Input validation

---

## 👨‍💻 Author

Aryan Gupta
