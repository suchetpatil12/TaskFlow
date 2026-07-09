# 🚀 TaskFlow - Full Stack Task Management Application

A modern **Full Stack Task Management System** built using **Spring Boot**, **React**, **TypeScript**, **MySQL**, **JWT Authentication**, and **Docker**.

The application enables users to securely manage tasks, monitor progress through an interactive dashboard, upload attachments, and organize work efficiently.

---

## 📸 Screenshots

### Dashboard

<img width="1897" height="957" alt="image" src="https://github.com/user-attachments/assets/f2949807-6689-4c00-aed0-758ed1ae9034" />


### Task Management

> Add your tasks page screenshot here.

### Swagger API

<img width="1891" height="883" alt="image" src="https://github.com/user-attachments/assets/2aea49d9-0bbd-4a16-8e84-a54ead2549b8" />


---

# ✨ Features

- 🔐 JWT Authentication & Authorization
- 👤 User Registration & Login
- 📝 Task CRUD Operations
- 📊 Dashboard Analytics
- 📅 Due Date Management
- 📎 File Upload Support
- 🔍 Search & Filtering
- 📱 Responsive UI
- 📖 Swagger API Documentation
- 🐳 Dockerized Full Stack Application

---

# 🛠 Tech Stack

## Backend

- Java 21
- Spring Boot 3
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- MySQL
- Maven
- Swagger (OpenAPI)

## Frontend

- React
- TypeScript
- Vite
- Material UI
- React Hook Form
- TanStack Query
- Axios
- React Router

## Database

- MySQL 8

## DevOps

- Docker
- Docker Compose
- Git
- GitHub

---

# 📂 Project Structure

```
Project 8 - Task Management Full Stack Application
│
├── docker-compose.yml
│
├── week8-taskflow-backend
│   ├── src
│   ├── Dockerfile
│   ├── pom.xml
│   └── application.properties
│
└── week8-taskflow-frontend
    ├── src
    ├── Dockerfile
    ├── package.json
    └── vite.config.ts
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/taskflow-fullstack.git
```

```bash
cd taskflow-fullstack
```

---

## Run using Docker

```bash
docker compose up --build
```

---

# 🌐 Application URLs

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:8080
```

Swagger

```
http://localhost:8080/swagger-ui/index.html
```

---

# 🔑 Authentication

The application uses **JWT (JSON Web Token)** authentication.

Workflow:

- Register
- Login
- Receive JWT Token
- Use token for secured APIs

---

# 📚 API Documentation

Swagger UI

```
http://localhost:8080/swagger-ui/index.html
```

---

# 🐳 Docker

The project is fully containerized using Docker.

Containers:

- MySQL
- Spring Boot Backend
- React Frontend

Start all services with:

```bash
docker compose up --build
```

Stop:

```bash
docker compose down
```

---

# 📌 Future Improvements

- Email Notifications
- Task Reminders
- Team Collaboration
- Calendar Integration
- Dark Mode Persistence
- Role-Based Dashboard
- CI/CD Pipeline
- Cloud Deployment (AWS/Azure)

---

# 👨‍💻 Author

**Suchet Patil**

GitHub:
https://github.com/suchetpatil12

LinkedIn:
https://www.linkedin.com/in/suchet-patil

---

# ⭐ If you found this project helpful, consider giving it a Star!
