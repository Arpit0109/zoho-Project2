# Project Documentation

This file is a full overview of the project I worked on in this repository. It explains the tech stack, the app structure, the frontend route tree, the backend flow, the worker and queue setup, Redis and MongoDB usage, and the purpose of the main files and components.

## What This Project Does

This project is a node monitoring and automation platform.

It lets admins and users:

- register and log in with role-based access
- view node health and system metrics
- run commands on nodes through a queue and worker
- create and manage schedules for repeated commands
- review command history and alerts
- view CPU, RAM, disk, and node status analytics

## Tech Stack

### Frontend

- React 19
- React Router DOM
- Vite
- Axios
- Chart.js and React Chart.js 2
- Recharts
- React Circular Progressbar
- React Icons
- Font Awesome

### Backend

- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- bcryptjs password hashing
- Bull queue
- ioredis / Redis
- node-cron
- ssh2
- cron-validator
- axios

### Infrastructure

- Docker
- Docker Compose
- Redis container for background job queue
- MongoDB container for persistence


## Main Application Flow

1. The frontend opens on the home page.
2. The user chooses Admin or User access and logs in through the auth modal.
3. JWT and user info are stored in local storage after login.
4. Users go to the dashboard routes, while admins get routed to the admin dashboard.
5. The backend checks node metrics from Prometheus.
6. The cron service periodically checks node status and alerts.
7. Commands are queued in Bull and processed by the worker.
8. Scheduled jobs are stored in MongoDB and started/stopped by the scheduler service.

## Frontend Route Tree

The route tree is defined in `frontend/src/App.jsx`.

### Public Route

- `/` -> `Home`

### User Routes

Wrapped by `DashboardLayout`:

- `/dashboard` -> `Dashboard`
- `/dashboard/nodes` -> `Nodes`
- `/dashboard/history` -> `History`
- `/dashboard/schedule` -> `Schedule`
- `/dashboard/alerts` -> `Alerts`
- `/dashboard/CPUChart` -> `CPUChart`

### Admin Routes

Wrapped by `AdminRoute` and `AdminLayout`:

- `/admin/dashboard` -> `AdminDashboard`
- `/admin/nodes` -> `NodesManagement`
- `/admin/schedule` -> `ScheduleManager`
- `/admin/history` -> `History`
- `/admin/alerts` -> `Alerts`
- `/admin/users` -> `AllUser`
- `/admin/CPUChart` -> `CPUChart`

## Frontend File Map

### Entry Files

- `frontend/src/main.jsx` - React entry point. Mounts `App` and loads global styles.
- `frontend/src/App.jsx` - Main route configuration for user and admin sections.
- `frontend/src/index.css` - Global CSS file. Currently empty.
- `frontend/src/App.css` - App-level CSS file. Currently empty.

### Home and Shared Landing Components

- `frontend/src/Home/Home.jsx` - Landing page. Shows the hero section, role cards, navbar, footer, and auth modal.
- `frontend/src/components/Navbar/Navbar.jsx` - Top navigation for the landing page.
- `frontend/src/components/Hero/Hero.jsx` - Hero banner with the project message.
- `frontend/src/components/RoleCard/RoleCard.jsx` - Role selection cards for admin and user login.
- `frontend/src/components/AuthModal/AuthModal.jsx` - Login and registration modal with role-based redirect.
- `frontend/src/components/Footer/Footer.jsx` - Footer text on the home page.

### User Dashboard Layout

- `frontend/src/pages/Dashboard/DashboardLayout.jsx` - Sidebar layout for user routes.
- `frontend/src/pages/Dashboard/Dashboard.jsx` - Main user dashboard with live node cards, averages, schedule preview, and history preview.
- `frontend/src/pages/Dashboard/Nodes.jsx` - Full node list with search and live refresh.
- `frontend/src/pages/Dashboard/History.jsx` - Command history page with filtering and clear history for admins.
- `frontend/src/pages/Dashboard/Schedule.jsx` - User schedule list view.
- `frontend/src/pages/Dashboard/Alerts.jsx` - Alerts panel that polls the backend.

### Admin Layout and Admin Screens

- `frontend/src/pages/Admin/AdminLayout.jsx` - Sidebar layout for admin routes.
- `frontend/src/pages/Admin/Dashboard/AdminDashboard.jsx` - Admin overview with node counts, alerts, schedule status, user summary, sound alert popup, and system metrics.
- `frontend/src/pages/Admin/Dashboard/NodesManagement.jsx` - Admin node management screen with search, add node, delete, multi-select, run command, and group command support.
- `frontend/src/pages/Admin/Dashboard/ScheduleManager.jsx` - Admin automation center for creating, updating, starting, stopping, and deleting schedules.
- `frontend/src/pages/Admin/Dashboard/AllUser.jsx` - Admin user management page with totals and role counts.
- `frontend/src/pages/Admin/Dashboard/Users.jsx` - Smaller user summary component used inside the admin dashboard.

### Admin Modals

- `frontend/src/pages/Admin/Dashboard/AddNodeModal.jsx` - Form for adding a new node.
- `frontend/src/pages/Admin/Dashboard/CommandModal.jsx` - Modal for running one command on a selected node.
- `frontend/src/pages/Admin/Dashboard/GroupCommandModal.jsx` - Modal for running multiple commands on nodes in a group.
- `frontend/src/pages/Admin/Dashboard/CreateScheduleModal.jsx` - Modal for creating a schedule and generating cron values.
- `frontend/src/pages/Admin/Dashboard/UpdateScheduleModal.jsx` - Modal for updating an existing schedule.

### Admin Node Cards

- `frontend/src/pages/Admin/Dashboard/AdminNodeCard.jsx` - Card view for a node in admin management.

### Shared Dashboard Components

- `frontend/src/components/Dashboard/NodeCard.jsx` - Reusable node card for user dashboard views.
- `frontend/src/components/Dashboard/HistoryList.jsx` - Compact recent history list.
- `frontend/src/components/Dashboard/StatusBadge.jsx` - Small online/offline status badge component.

### Analytics

- `frontend/src/components/CPUChart.jsx` - Live CPU, RAM, disk, heatmap, and table analytics view powered by Grafana/Prometheus data.

### Routing Guard

- `frontend/routes/AdminRoute.jsx` - Protects admin routes and redirects non-admin users to the home page.

### Frontend Assets

- `frontend/public/favicon.svg` - App icon.
- `frontend/public/alert.wav` - Sound used for admin alert notifications.
- `frontend/public/icons.svg` - Shared icon asset file.

### Frontend Config Files

- `frontend/package.json` - Frontend dependencies and Vite scripts.
- `frontend/vite.config.js` - Vite configuration.
- `frontend/eslint.config.js` - ESLint configuration.
- `frontend/index.html` - Vite HTML entry.
- `frontend/README.md` - Frontend readme.
- `frontend/Dockerfile` - Frontend container build file.
- `frontend/.env` - Frontend environment variables, including the API URL.
- `frontend/.gitignore` - Git ignore rules for the frontend.
- `frontend/.dockerignore` - Docker ignore rules for the frontend image.

## Backend File Map

### Backend Entry Files

- `Backend/server.js` - Main server startup. Connects to MongoDB, starts cron and schedules, then listens on the port.
- `Backend/app.js` - Express app setup and route mounting.
- `Backend/config/db.js` - MongoDB connection helper.

### Authentication

- `Backend/routes/authRoutes.js` - Register and login endpoints.
- `Backend/controllers/authController.js` - Creates users, hashes passwords, verifies login, and returns JWT tokens.
- `Backend/middleware/authMiddleware.js` - JWT protection middleware and admin-only guard.

### Nodes and Commands

- `Backend/routes/nodeRoutes.js` - Node metrics, add node, command execution, group commands, alerts, history, delete, restart, and C process endpoint.
- `Backend/controllers/nodeController.js` - Node creation, live metrics mapping, command queueing, group command execution, history, alerts, and node actions.
- `Backend/models/nodeModel.js` - Node schema with name, IP, credentials, group, and status.
- `Backend/models/commandModel.js` - Command history schema.

### Schedules

- `Backend/routes/scheduleRoutes.js` - Schedule create, list, update, start, stop, and delete endpoints.
- `Backend/controllers/scheduleController.js` - Schedule CRUD and start/stop logic.
- `Backend/models/scheduleModel.js` - Schedule schema with node reference, command, cron expression, and status.
- `Backend/services/schedulerService.js` - Starts and stops cron jobs and rehydrates running schedules on boot.

### Users

- `Backend/routes/userRoutes.js` - Admin-only user list endpoint.
- `Backend/controllers/userController.js` - Returns users without passwords.
- `Backend/models/userModel.js` - User schema with email, password, and role.

### Metrics and Alerts

- `Backend/routes/grafanaRoutes.js` - Metrics endpoint for the CPU chart view.
- `Backend/controllers/grafanaController.js` - Pulls range metrics from Grafana/Prometheus and reshapes them for the frontend chart.
- `Backend/services/prometheusService.js` - Queries Prometheus for CPU, RAM, and node status.
- `Backend/services/alertService.js` - Builds alert lists for offline nodes and high CPU/RAM usage.
- `Backend/services/cronService.js` - Periodic cron job that updates node status and checks alerts.

### Native Helper and Process Output

- `Backend/controllers/cController.js` - Returns process data from the native helper.
- `Backend/services/cService.js` - Runs the compiled `process.exe` and returns stdout.
- `Backend/c_modules/process.c` - Native C source.
- `Backend/c_modules/process` - Compiled binary or helper artifact.
- `Backend/c_modules/process.exe` - Windows executable used by `cService`.

### Background Jobs and Queueing

- `Backend/queues/commandQueue.js` - Bull queue connected to Redis.
- `Backend/workers/commandWorker.js` - Queue processor that executes SSH commands and stores results.
- `Backend/worker.js` - Worker process entry. Connects to MongoDB and loads the queue processor.

### Backend Services

- `Backend/services/sshService.js` - SSH command execution and node availability checks.
- `Backend/services/cronService.js` - Periodic status checker and alert runner.
- `Backend/services/schedulerService.js` - Schedule lifecycle management.
- `Backend/services/prometheusService.js` - Prometheus query helpers.
- `Backend/services/alertService.js` - Alert evaluation logic.
- `Backend/services/cService.js` - Native process wrapper.

### Backend Routes and Middleware

- `Backend/routes/authRoutes.js` - Authentication routes.
- `Backend/routes/nodeRoutes.js` - Node and command routes.
- `Backend/routes/scheduleRoutes.js` - Schedule routes.
- `Backend/routes/userRoutes.js` - User route.
- `Backend/routes/grafanaRoutes.js` - Grafana metrics route.
- `Backend/middleware/authMiddleware.js` - Access control middleware.

### Backend Config and Runtime

- `Backend/package.json` - Backend dependencies and Node/CommonJS setup.
- `Backend/package-lock.json` - Locked backend dependency tree.
- `Backend/Dockerfile` - Backend container build file.
- `Backend/.gitignore` - Git ignore rules for backend files.

## Root Files

- `package.json` - Minimal root package file with `react-icons` listed.
- `package-lock.json` - Root lockfile.
- `docker-compose.yml` - Full local stack definition.

## Docker Compose Stack

The Compose file starts five services:

- `backend` on port `5000`
- `worker` for background SSH command execution
- `frontend` on port `5173`
- `redis` on port `6379`
- `mongo` on port `27017`

It wires the backend and worker to Redis, and the backend/worker to MongoDB. The frontend uses a volume mount for live development.

## Important Environment Variables

- `VITE_API_URL` - Frontend API base URL
- `PORT` - Backend listening port
- `MONGO_URI` - MongoDB connection string
- `REDIS_HOST` - Redis host for Bull queue
- `REDIS_PORT` - Redis port for Bull queue
- `JWT_SECRET` - JWT signing secret
- `GRAFANA_TOKEN` - Grafana/Prometheus authorization token

## Notes About The Codebase

- `frontend/src/App.css` and `frontend/src/index.css` are currently empty.
- There are two user-management components in the admin area: `AllUser.jsx` is the full page, while `Users.jsx` is the compact dashboard summary version.
- `AddNodeModal.jsx` includes a defensive check so the Add button only works when `onAdd` is passed in.
- Node metrics are derived from Prometheus and rendered as `online` or `offline` with CPU/RAM values hidden when a node is offline.
- Command execution is intentionally asynchronous: the UI queues work and the worker writes results back into MongoDB.

## Summary Of What I Built

I built a full-stack infrastructure monitoring and automation app with role-based login, user/admin dashboards, live node metrics, SSH command execution through a Redis-backed queue, schedule management, alerting, and Grafana/Prometheus analytics.
