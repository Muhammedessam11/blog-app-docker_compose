# 📝 Blog App

A simple blog application built with **Node.js** (Express) and **PostgreSQL** using **Docker Compose** for containerized development.

## ✨ Features

- RESTful API for managing blog posts (Create, Read, Update, Delete).
- PostgreSQL database for data storage.
- pgAdmin for easy database management through a web interface.
- Hot-reload in development mode (via volume mounting).
- Persistent data storage with Docker volumes.

---

## 📂 Project Structure

blog-app/
│── backend/
│   ├── package.json
│   ├── index.js
│   └── Dockerfile
│── docker-compose.yml
└── README.md

## 🛠️ Prerequisites
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

---

## ⚙️ Environment Variables
These are already set in `docker-compose.yml` but can be customized:

**Backend**
    - DB_HOST=postgres
    - DB_PORT=5432
    - DB_USER=admin
    - DB_PASSWORD=admin123
    - DB_NAME=blog


**PostgreSQL**
    - POSTGRES_USER=admin
    - POSTGRES_PASSWORD=admin123
    - POSTGRES_DB=blog


**pgAdmin**
    - PGADMIN_DEFAULT_EMAIL=admin@admin.com
    - PGADMIN_DEFAULT_PASSWORD=admin123



## ▶️ How to Run

```bash
docker compose up -d --build .
```


## Open your browser at:

```
GET http://<your-public-ip>:3000 → Backend API
GET http://<your-public-ip>:8081 → pgAdmin
```

## Note

If you are running this on an AWS EC2 instance, make sure to open **port 8081 and 3000** in your EC2 instance's **Security Group** settings to allow external traffic.

## 🧑‍💻 Author:
Developed by Mohamed with Docker 🐳 .