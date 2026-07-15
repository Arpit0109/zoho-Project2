# Infrastructure Monitoring & Automation Platform

## Project Overview

This project is a full-stack **Infrastructure Monitoring and Automation
Platform** designed to simplify Linux server management. It enables
administrators to monitor system health in real time, execute remote
commands securely, automate repetitive tasks, and visualize
infrastructure metrics through an intuitive dashboard.

The platform combines modern web technologies with background job
processing, SSH automation, and monitoring tools such as **Prometheus**
and **Grafana** to provide a scalable solution for infrastructure
management.

------------------------------------------------------------------------

# Key Features

## Authentication & Authorization

-   Secure JWT-based authentication
-   Password hashing using bcrypt
-   Role-Based Access Control (RBAC)
-   Separate Admin and User dashboards

## Infrastructure Monitoring

-   Real-time CPU, RAM, Disk, and Node Status monitoring
-   Live system health updates
-   Prometheus-powered metrics collection
-   Grafana-based analytics and visualization

## Remote Command Execution

-   Execute commands on remote Linux servers through SSH
-   Asynchronous execution using Bull Queue
-   Redis-backed job processing
-   Complete command execution history

## Automation & Scheduling

-   Create recurring command schedules
-   Cron-based automation
-   Start, stop, update, and delete scheduled tasks
-   Automatic schedule recovery after server restart

## Alerts & Notifications

-   Offline node detection
-   High CPU utilization alerts
-   High RAM utilization alerts
-   Centralized alert dashboard

## Analytics Dashboard

-   Live infrastructure metrics
-   Resource utilization charts
-   Historical performance tracking
-   Interactive data visualization

------------------------------------------------------------------------

# Technology Stack

## Frontend

-   React 19
-   React Router DOM
-   Vite
-   Axios
-   Chart.js
-   React Chart.js 2
-   Recharts
-   React Circular Progressbar
-   React Icons
-   Font Awesome

## Backend

-   Node.js
-   Express.js
-   MongoDB
-   Mongoose
-   JWT Authentication
-   bcryptjs
-   Bull Queue
-   Redis (ioredis)
-   Node Cron
-   SSH2
-   Axios

## Infrastructure & DevOps

-   Docker
-   Docker Compose
-   Prometheus
-   Grafana
-   Redis
-   MongoDB

------------------------------------------------------------------------

# System Workflow

1.  Users authenticate using JWT-based login.
2.  Based on their role, they are redirected to either the Admin or User
    dashboard.
3.  Prometheus continuously collects metrics from monitored Linux nodes.
4.  The backend processes and exposes these metrics through REST APIs.
5.  Grafana visualizes infrastructure data using interactive charts.
6.  Remote commands are added to a Bull Queue.
7.  Background workers retrieve queued jobs and execute them via SSH.
8.  Command outputs are stored in MongoDB.
9.  Scheduled automation tasks execute periodically using Cron.
10. Alert services continuously monitor node health and generate
    notifications.

------------------------------------------------------------------------

# Project Architecture

``` text
Frontend (React)
        ↓
Backend (Express.js API)
        ↓
Authentication (JWT)
        ↓
MongoDB Database
        ↓
Bull Queue (Redis)
        ↓
Worker Process
        ↓
SSH Execution on Linux Nodes
        ↓
Prometheus Metrics
        ↓
Grafana Dashboard
```

------------------------------------------------------------------------

# Frontend Modules

## Public Pages

-   Landing Page
-   Authentication Modal
-   Navbar
-   Footer

## User Dashboard

-   Dashboard Overview
-   Nodes
-   Command History
-   Schedule Management
-   Alerts
-   Analytics

## Admin Dashboard

-   Dashboard Overview
-   Node Management
-   User Management
-   Schedule Manager
-   Alerts
-   Analytics
-   Group Command Execution

------------------------------------------------------------------------

# Backend Modules

## Authentication

-   User Registration
-   Login
-   JWT Authorization
-   Role Validation

## Node Management

-   Add/Delete Nodes
-   Node Status
-   Metrics Collection
-   Remote Command Execution

## Scheduling

-   Create Schedule
-   Update Schedule
-   Delete Schedule
-   Start/Stop Schedule
-   Automatic Job Recovery

## Monitoring

-   Prometheus Integration
-   CPU Monitoring
-   RAM Monitoring
-   Disk Monitoring
-   Node Health Monitoring

------------------------------------------------------------------------

# Summary

Built a scalable full-stack infrastructure management platform featuring
secure authentication, live server monitoring, remote SSH automation,
background job processing with Redis & Bull Queue, Grafana dashboards,
Prometheus metrics, cron-based scheduling, and role-based
administration.
