# Intern Data and Batches Management System

This project is a web-based application for managing intern data and training batches. The backend is built with Spring Boot, and the frontend is built with Angular.

For detailed information on the API endpoints, please see the [API Endpoints Documentation](api_endpoints.md).


 Project Title
IDMS: Intern & Batch Data Management System

 Overview
A full-stack web application to manage intern registrations, batch assignments, and ID card generation for organizations. Built using Java Spring Boot (backend) and Angular (frontend), it supports CRUD operations, filtering, and responsive UI.

 Features
 Intern Management
Add intern with details (name, email, mobile, ID card type, joining date, batch)

Auto-generate unique Intern ID:

Format:

Free: TDA{YYYYMMDD}-{001}

Premium: EMP{YYYYMMDD}-{001}

View, update, delete intern records

Filter by name, batch, or ID card type

 Batch Management
Create batch with start date (end date auto-calculated: +6 months)

Assign interns to batches

View batch list with intern count and details

 Additional Features
Batch overview with intern performance

Responsive design for desktop and mobile

Validation for email, mobile, and batch assignment

 Tech Stack
Layer	Technology
Backend	Java, Spring Boot
Database	MySQL / PostgreSQL
Frontend	Angular (latest)
UI Library	Angular Material
API Calls	Angular HTTP Client / Axios


Run using:

bash
mvn spring-boot:run
Frontend
Navigate to frontend/

Install dependencies:

bash
npm install
Run Angular app:

bash
ng serve

Future Enhancements
Intern performance tracking

Email/SMS notifications

Role-based access (Admin, Manager)