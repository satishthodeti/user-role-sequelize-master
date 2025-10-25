# Node-Sequelize User-Role Management API

A **CRUD API** for managing Users and Roles with **many-to-many relationships** using Node.js, Express, Sequelize, and PostgreSQL.  
Supports user role assignment, secure password hashing, and follows industry best practices.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Setup & Installation](#setup--installation)
- [Environment Variables](#environment-variables)
- [Running the App](#running-the-app)
- [Database](#database)
- [API Documentation](#api-documentation)
- [Scripts](#scripts)
- [Best Practices](#best-practices)
- [License](#license)

---

## Tech Stack

- Node.js  
- Express.js  
- Sequelize ORM  
- PostgreSQL  
- bcryptjs (password hashing)  
- Swagger (API documentation)

---

## Features

- User CRUD (`US001` style custom user IDs)  
- Role CRUD (`RO001` style custom role IDs optional)  
- Many-to-many relationship between Users and Roles  
- Assign, remove, or replace roles for users  
- Password hashing using bcrypt  
- Validation using Sequelize and optional validators  
- Swagger-based API documentation (`/api-docs`)  

---

## Folder Structure

```
node-sequelize-user-role/
├─ src/
│  ├─ config/
│  │  └─ config.js        # Reads .env and DB config
│  ├─ models/
│  │  ├─ index.js         # Sequelize init & associations
│  │  ├─ user.model.js
│  │  ├─ role.model.js
│  │  └─ userRole.model.js
│  ├─ controllers/
│  │  ├─ user.controller.js
│  │  └─ role.controller.js
│  ├─ routes/
│  │  ├─ index.js
│  │  ├─ user.routes.js
│  │  └─ role.routes.js
│  ├─ middlewares/
│  │  ├─ errorHandler.js
│  │  └─ validate.js
│  ├─ validators/
│  │  ├─ user.validator.js
│  │  └─ role.validator.js
│  ├─ utils/
│  │  └─ logger.js
│  ├─ swagger/
│  │  └─ swagger.json
│  └─ index.js            # App entry point
├─ .env
├─ package.json
└─ README.md
```

---

## Setup & Installation

1. Clone the repository:
```bash
git clone https://github.com/satishthodeti/user-role-sequelize-master.git
cd user-role-sequelize-master
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (see below for required variables)

4. Initialize the database:
```bash
npx sequelize db:create
```

---

## Environment Variables

Example `.env`:
```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=yourpassword
DB_NAME=user_role_db
DB_DIALECT=postgres
```

---

## Running the App

- Development:
```bash
npm run dev
```

- Production:
```bash
npm start
```

- The API will run on `http://localhost:3000/api/v1`

---

## Database

- Users Table (`users`):
  - `id`: UUID, primary key  
  - `user_id`: Custom ID like `US001`  
  - `name`  
  - `email` (unique)  
  - `password` (hashed)  

- Roles Table (`roles`):
  - `id`: UUID, primary key  
  - `name`  
  - `description`  

- UserRoles Table (`user_roles`):
  - Many-to-many relationship between Users and Roles

- Sequelize auto-generates timestamps: `createdAt`, `updatedAt`  

---

## API Documentation

Swagger UI available at:  
```
http://localhost:3000/api-docs
```

Endpoints include:

### Users
- `POST /users` – Create user  
- `GET /users` – List users  
- `GET /users/{id}` – Get user by ID  
- `PUT /users/{id}` – Update user  
- `DELETE /users/{id}` – Delete user  
- `POST /users/{id}/roles` – Replace all roles  
- `POST /users/{id}/roles/add` – Add single role  
- `POST /users/{id}/roles/remove` – Remove role  

### Roles
- `POST /roles` – Create role  
- `GET /roles` – List roles  
- `GET /roles/{id}` – Get role by ID  
- `PUT /roles/{id}` – Update role  
- `DELETE /roles/{id}` – Delete role  

All responses return JSON with `success` and `data` where applicable.

---

## Scripts

- `npm run dev` – Run in development mode with nodemon  
- `npm start` – Run production mode  

---

## Best Practices Implemented

- Sequelize **hooks** for password hashing  
- Custom `user_id` for public-facing IDs  
- Hiding passwords using `toJSON()`  
- Optional eager-loading of associations (`include`)  
- Centralized **error handler middleware**  
- API structured using **controllers, routes, validators**  
- Environment variables for configuration  
- Swagger-based API documentation

---
![alt text](image.png)
![alt text](image-1.png)