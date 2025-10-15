# TaskManager — Spring Boot + MongoDB + React

## Overview
A minimal task management app:
- Backend: Spring Boot (Java 17, Maven) + Spring Data MongoDB
- Auth: JWT (login/register), roles (USER, ADMIN)
- Entities: User, Task (title, description, status, priority, dueDate, assignedTo, attachments)
- File upload: up to 3 PDFs per task, stored in local `uploads/` and file metadata in MongoDB
- Frontend: React (create-react-app) minimal UI for register/login and CRUD tasks
- Dockerized: backend + frontend + mongo via `docker-compose.yml`
- Swagger API docs at `/swagger-ui.html`

## Quick start (docker)
```bash
docker-compose up --build
```
- Backend: http://localhost:8080
- Frontend: http://localhost:3000

## Local dev (backend)
Requirements: Java 17, Maven, Node 14+
```bash
cd backend
mvn clean package
java -jar target/taskmanager-0.0.1-SNAPSHOT.jar
```

## Local dev (frontend)
```bash
cd frontend
npm install
npm start
```

## Notes
- This is a scaffold to satisfy assignment requirements: authentication, CRUD, file uploads, docs, docker.
- Tests: basic unit/integration tests included for auth and tasks.


## Frontend enhancements
- Upgraded UI: Material UI (MUI) components
- State management: Redux Toolkit (tasks + auth)
- Full task create form with PDF upload (max 3), priority, due date


## Frontend updated to React + Bootstrap
- Replaced Material UI with Bootstrap 5 and react-bootstrap.
- Simple, clean Bootstrap-based components for login, task create, and task list.
