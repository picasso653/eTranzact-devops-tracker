# Database Schema - DevOps Tracker

## PostgreSQL Tables

### 1. `deployments`
Stores records of every deployment event.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique identifier. |
| `application_name` | VARCHAR(255) | NOT NULL | Name of the app/service. |
| `deployment_date` | TIMESTAMP | NOT NULL, DEFAULT NOW() | When it happened. |
| `description` | TEXT | | Brief overview of changes. |
| `application_path` | TEXT | NOT NULL | Path/URL of the app. |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Record creation time. |

### 2. `downtime_reports`
Stores records of system outages.

| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique identifier. |
| `application_name` | VARCHAR(255) | NOT NULL | Affected application. |
| `services_affected` | TEXT | NOT NULL | CSV or list of services. |
| `start_time` | TIMESTAMP | NOT NULL | When the issue started. |
| `end_time` | TIMESTAMP | | When the issue was resolved. |
| `duration_minutes` | INTEGER | | Calculated duration (resolved - start). |
| `severity` | VARCHAR(10) | CHECK (severity IN ('HIGH', 'MEDIUM', 'LOW')) | Impact level. |
| `description` | TEXT | | Root cause or details. |
| `created_at` | TIMESTAMP | DEFAULT NOW() | Record creation time. |

## Relationships
Currently, the tables are independent but linked logically by `application_name`. 

### Indexing Strategy
*   `IDX_DEPLOYMENTS_APP_NAME`: Index on `deployments(application_name)` for fast filtering.
*   `IDX_DEPLOYMENTS_DATE`: Index on `deployments(deployment_date)` for chronological sorting.
*   `IDX_DOWNTIME_APP_NAME`: Index on `downtime_reports(application_name)`.
*   `IDX_DOWNTIME_SEVERITY`: Index on `downtime_reports(severity)`.

## SQL Initialization Snippet
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE deployments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    application_name VARCHAR(255) NOT NULL,
    deployment_date TIMESTAMP NOT NULL DEFAULT NOW(),
    description TEXT,
    application_path TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE downtime_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    application_name VARCHAR(255) NOT NULL,
    services_affected TEXT NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP,
    duration_minutes INTEGER,
    severity VARCHAR(10) CHECK (severity IN ('HIGH', 'MEDIUM', 'LOW')) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
```
