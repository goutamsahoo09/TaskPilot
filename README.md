# TaskPilot

A full-stack task management and productivity analytics application designed to simplify everyday planning, organize tasks and monitor productivity through interactive dashboards and data-driven insights.

## Live Demo

**Application:** https://taskpilot-bza2.onrender.com

## Overview

TaskPilot provides a centralized workspace for managing personal, academic and professional tasks. It combines task management with SQL-powered analytics, allowing users to track progress, prioritize activities and visualize productivity.

The application integrates a responsive React frontend, an Express REST API and a persistent PostgreSQL database.

## Key Features

- **User Authentication:** Secure registration, login and session management.
- **Task Management:** Create, update, complete and delete tasks.
- **Priority Management:** Assign low, medium or high priorities.
- **Task Categories:** Organize tasks into Study, Work, Personal, Fitness and Other.
- **Advanced Filtering:** Search and filter tasks by status, priority and category.
- **Deadline Tracking:** Manage due dates and identify overdue tasks.
- **Productivity Analytics:** Monitor task performance using SQL-based analytical queries.
- **Interactive Visualizations:** View priority distribution and task completion charts.
- **Theme Management:** Switch between dark and light modes.
- **CSV Export:** Download task records for external analysis.
- **Persistent Storage:** Store user information and tasks in PostgreSQL.
- **Responsive Design:** Accessible across desktop and mobile devices.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Data Analytics | SQL |
| Input Validation | Zod |
| Styling | CSS, Lucide React |
| Containerization | Docker |
| Version Control | Git, GitHub |
| Cloud Deployment | Render |

## System Architecture

```text
               User
                 |
                 v
       React + TypeScript
                 |
                 v
          REST API Layer
        Node.js + Express
                 |
                 v
             Prisma ORM
                 |
                 v
            PostgreSQL
```

## Database Design

The application uses a relational database architecture consisting of three primary entities:

- **User:** Stores user account information.
- **Session:** Manages authenticated user sessions.
- **Task:** Stores task details, categories, priorities, statuses and deadlines.

Database relationships, indexes and constraints support efficient querying and data integrity.

## Productivity Analytics

The analytics dashboard provides insights into:

- Total tasks
- Completed tasks
- Pending tasks
- Tasks in progress
- Overdue tasks
- Priority distribution
- Overall completion rate

SQL aggregation, conditional filtering and mathematical operations are used to generate productivity metrics directly from the database.

## Development Contributions

- Implemented SQL-powered productivity analytics.
- Developed dashboard visualizations.
- Integrated task categorization and filtering.
- Implemented persistent theme preferences.
- Developed CSV export functionality.
- Enhanced database schema and indexing.
- Improved dependency security.
- Configured production builds and cloud deployment.

## Project Structure

```text
TaskPilot/
├── client/
│   ├── src/
│   ├── index.html
│   └── package.json
├── server/
│   ├── src/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   └── package.json
├── render.yaml
├── package.json
└── README.md
```

## Local Installation

### Prerequisites

- Node.js
- npm
- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone https://github.com/goutamsahoo09/TaskPilot.git
cd TaskPilot
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Create a local `.env` file with the required database and application configuration.

### 4. Start PostgreSQL

```bash
docker compose up -d
```

### 5. Generate Prisma Client

```bash
npm run db:generate
```

### 6. Apply database migrations

```bash
npm run db:deploy
```

### 7. Start the development server

```bash
npm run dev
```

Access the application at `http://localhost:5173`.

## Production Build

```bash
npm run typecheck
npm run build
```

## Deployment

TaskPilot is deployed on Render using a cloud-hosted Node.js web service and PostgreSQL database.

The deployment configuration manages application builds, environment variables and database connectivity.

**Deployment Platform:** Render

**Database:** PostgreSQL

**Protocol:** HTTPS

The free hosting instance may experience cold starts after inactivity. Database availability is subject to the hosting plan's limitations.

## Project Objectives

- Demonstrate full-stack application development.
- Implement secure authentication and REST API integration.
- Apply relational database design principles.
- Generate meaningful insights through SQL analytics.
- Implement interactive data visualizations.
- Gain practical experience in production deployment.

## Future Enhancements

- Weekly and monthly productivity reports
- Task reminders and notifications
- Advanced analytical dashboards
- Recurring task management
- PDF report generation

## Developer Profile

**Goutam Sahoo**

GitHub: https://github.com/goutamsahoo09

---

**TaskPilot — Plan smarter. Stay organized. Track your progress.**