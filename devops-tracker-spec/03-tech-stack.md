# Tech Stack & Architecture - DevOps Tracker

## Frontend: Modern Interaction Layer
*   **Framework**: [React](https://react.dev/) (v18+) with [TypeScript](https://www.typescriptlang.org/).
*   **Routing**: [TanStack Router](https://tanstack.com/router) for type-safe routing and seamless transitions.
*   **State Management & Data Fetching**: [TanStack Query](https://tanstack.com/query) (React Query) for efficient caching and synchronization with the Quarkus backend.
*   **Animations**: [Framer Motion](https://www.framer.com/motion/) and [Lottie](https://lottiefiles.com/) for fluid, premium interactions.
*   **Styling**: Tailwind CSS with Modern Variables/Modules (keeping it flexible and high-end as requested).
*   **Icons**: Lucide React for consistent, clean iconography.

## Backend: Reactive Java Core
*   **Framework**: [Quarkus](https://quarkus.io/) (The Supersonic Subatomic Java Framework).
*   **Language**: Java (JDK 17 or 21).
*   **Build Tool**: Maven.
*   **Database Access**: Hibernate Reactive with Panache (for non-blocking DB operations).
*   **API Pattern**: RESTful services using JAX-RS/RESTEasy Reactive.
*   **Validation**: Jakarta Bean Validation for strict input checking.
*   **Reporting Libraries**: 
    *   [OpenPDF](https://github.com/LibrePDF/OpenPDF) or [iText](https://itextpdf.com/) for dynamic PDF generation.
    *   [Apache Commons CSV](https://commons.apache.org/proper/commons-csv/) for standard CSV formatting.

## Database: Relational Foundation
*   **Engine**: [PostgreSQL](https://www.postgresql.org/).
*   **Schema**: Relational schema optimizing for time-series-like queries (deployments/downtimes).

## System Design
The system follows a typical Client-Server architecture with a focus on high performance and reactive responsiveness.

1.  **Presentation Tier**: A Single Page Application (SPA) built with React. It uses TanStack Router to manage state-driven URLs and Framer Motion to provide a "native-app" feel.
2.  **API Gateway / Backend**: Quarkus provides a slim, high-performance REST API. It uses Reactive drivers to communicate with PostgreSQL, ensuring the server can handle high-concurrency logging without blocking.
3.  **Data Tier**: PostgreSQL stores persistent records for `Deployments` and `DowntimeReports`. Indices will be placed on `application_name` and `deployment_date` for fast retrieval.

## System Functions
*   **Deployment Logging Service**: Handles POST/GET requests for deployment records.
*   **Incident Management Service**: Handles tracking of downtime reports and severity calculations.
*   **Analytics Engine**: (Virtual) Logic within the backend to calculate MTTR and deployment frequency metrics.
