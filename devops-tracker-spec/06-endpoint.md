# API Endpoints - DevOps Tracker

## Base URL
`http://localhost:8080/api/v1`

## 1. Deployment Endpoints

### GET `/deployments`
Retrieve all deployment logs.
*   **Query Params**: 
    *   `app_name` (optional): Filter by application.
    *   `limit` (optional): Max records.
*   **Success Response**: `200 OK`
*   **Body**: List of Deployment objects.

### POST `/deployments`
Log a new deployment.
*   **Request Body**:
    ```json
    {
      "applicationName": "Payment Gateway",
      "deploymentDate": "2023-10-27T10:00:00Z",
      "description": "Fixed bug in processing logic",
      "applicationPath": "/opt/apps/payment-v2"
    }
    ```
*   **Success Response**: `201 Created`

---

## 2. Downtime Report Endpoints

### GET `/downtime-reports`
Retrieve all downtime incidents.
*   **Query Params**: 
    *   `severity` (optional): Filter by HIGH, MEDIUM, LOW.
*   **Success Response**: `200 OK`
*   **Body**: List of DowntimeReport objects.

### POST `/downtime-reports`
Report a new downtime.
*   **Request Body**:
    ```json
    {
      "applicationName": "Auth Service",
      "servicesAffected": "Login, Password Reset",
      "startTime": "2023-10-27T08:30:00Z",
      "endTime": "2023-10-27T09:15:00Z",
      "severity": "HIGH",
      "description": "Database connection pool exhausted"
    }
    ```
*   **Success Response**: `201 Created`

### GET `/downtime-reports/stats`
Get high-level statistics like MTTR.
*   **Success Response**: `200 OK`
*   **Body**:
    ```json
    {
      "totalIncidents": 15,
      "highSeverityCount": 3,
      "averageResolutionTimeMinutes": 45
    }
    ```

---

## 3. Export Endpoints

### GET `/export/deployments`
Export deployment logs in CSV or PDF.
*   **Query Params**: 
    *   `format`: `csv` or `pdf` (required).
    *   `start_date`: ISO8601 timestamp (optional).
    *   `end_date`: ISO8601 timestamp (optional).
    *   `app_name`: Filter by application (optional).
*   **Success Response**: `200 OK`
*   **Body**: Binary file stream.

### GET `/export/downtime`
Export downtime reports in CSV or PDF.
*   **Query Params**: 
    *   `format`: `csv` or `pdf` (required).
    *   `start_date`: ISO8601 timestamp (optional).
    *   `end_date`: ISO8601 timestamp (optional).
    *   `severity`: Filter by severity (optional).
*   **Success Response**: `200 OK`
*   **Body**: Binary file stream.

---

## 4. General Endpoints

### GET `/health`
Check if the Quarkus backend is alive.
*   **Success Response**: `200 OK`
*   **Body**: `{"status": "UP"}`
