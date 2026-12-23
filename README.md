# Wipro TalentNext – Full Stack Lab Exercises

Day-wise solutions for the hands-on lab exercises. Every day has its own folder with the source code, a README and the output.

The same Student Management System is used from start to end.

## Contents

| Folder | Topic |
|--------|-------|
| [Day 01](Day-01-Spring-REST) | Spring REST API Fundamentals |
| [Day 02](Day-02-Spring-Data-JPA) | Spring Data JPA and Database Connectivity |
| [Day 03](Day-03-JPA-Advanced) | Spring Data JPA Advanced Operations |
| [Day 04](Day-04-Exception-Handling) | Exception Handling and REST API Validation |
| [Day 05](Day-05-Spring-Testing) | Spring Testing and Mocking |
| [Day 06](Day-06-OpenAPI) | API Documentation using OpenAPI |
| [Day 07](Day-07-Monolith) | Introduction to Microservices (the monolith) |
| [Day 08](Day-08-Microservices) | Convert the monolith into microservices |
| [Day 09](Day-09-Eureka) | Netflix OSS and Spring Cloud |
| [Day 10](Day-10-API-Gateway) | Spring Cloud Gateway |
| [Day 11](Day-11-Resilience4J) | Circuit Breaker using Resilience4J |
| [Day 12](Day-12-Kafka) | Event-Driven Microservices with Apache Kafka |
| [Day 13](Day-13-GenAI-Mini-Project) | GenAI and Backend Evaluation |
| [Day 14](Day-14-React-Setup) | Introduction to React and Project Setup |
| [Day 15](Day-15-React-Components) | React Components and JSX |
| [Day 16](Day-16-React-Props-State) | React Props and State |
| [Day 17](Day-17-React-Events-Refs-Lifecycle) | React Events, Refs and Lifecycle |
| [Day 18](Day-18-React-Forms) | Composable Components and Form Handling |
| [Day 19](Day-19-React-HOC-RenderProps) | Higher Order Components and Render Props |
| [Day 20](Day-20-React-Context-Router) | Context API and React Router |
| [Day 21](Day-21-Routing-NodeJS) | Routing Transitions and Node.js |
| [Day 22](Day-22-React-API-Integration) | ReactJS Evaluation and Backend Integration |
| [Day 23](Day-23-React-Mini-Project) | React Student Management mini project |
| [Day 24](Day-24-TypeScript) | TypeScript Fundamentals |
| [Day 25](Day-25-Angular-CLI) | Angular Overview and Angular CLI |
| [Day 26](Day-26-Angular-Data-Binding) | Angular Components and Data Binding |
| [Day 27](Day-27-Angular-Directives-Pipes) | Angular Directives and Pipes |
| [Day 28](Day-28-Angular-Component-Communication) | Nested Components and Component Communication |
| [Day 29](Day-29-Angular-Lifecycle) | Angular Lifecycle Methods |
| [Day 30](Day-30-Angular-Services-DI) | Angular Services and Dependency Injection |
| [Day 31](Day-31-Angular-Routing-REST) | Angular Routing and REST API Integration |
| [Day 32](Day-32-Angular-Forms) | Angular Forms |
| [Day 33](Day-33-Angular-Material) | Angular Material and Angular Evaluation |
| [Capstone](Capstone-Project) | Student Management Portal (microservices, JWT, Kafka, React) |

## How to run

| Area | Needs | Command |
|------|-------|---------|
| Spring Boot days | JDK 17+, Maven, MySQL 8 (from Day 2) | `mvn spring-boot:run` |
| React days | Node 20+ | `npm install && npm run dev` |
| Angular days | Node 20+ | `npm install && npm start` |

MySQL user and password are read from `DB_USERNAME` and `DB_PASSWORD` (default `root` / `root`).

Server ports used by the lab: 8080 to 8083, 8761, and 9092 for Kafka.
