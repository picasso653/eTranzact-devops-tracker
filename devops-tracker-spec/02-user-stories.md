# User Stories - DevOps Tracker

## Personas
1.  **DevOps Engineer (The Creator)**: Responsible for logging deployments and reporting downtimes.
2.  **Manager (The Reviewer)**: Reviews deployment history and downtime trends to assess team performance and system stability.
3.  **Developer (The Consumer)**: Checks the track record of their application's deployments and recent stability.

## Stories

### Deployment Tracking
*   **AS A** DevOps Engineer,
    **I WANT TO** log a new deployment with the application name, date, description, and path,
    **SO THAT** there is a permanent record of the change to the environment.
*   **AS A** Manager,
    **I WANT TO** view a list of all recent deployments across different applications,
    **SO THAT** I can keep track of the release velocity.
*   **AS A** DevOps Engineer,
    **I WANT TO** search or filter deployments by application name or date range,
    **SO THAT** I can quickly find records for specific audit requests.

### Downtime Reporting
*   **AS A** DevOps Engineer,
    **I WANT TO** report a system downtime by specifying the affected services, severity, and resolution duration,
    **SO THAT** we can track incident frequency and impact.
*   **AS A** Manager,
    **I WANT TO** see a dashboard of high-severity issues,
    **SO THAT** I can prioritize root cause analysis for the most critical failures.
*   **AS A** Developer,
    **I WANT TO** see the duration it took to resolve a downtime for my application,
    **SO THAT** I can understand the impact on my users.

### Data Export & Compliance
*   **AS A** Manager,
    **I WANT TO** export the deployment log for the last month as a PDF,
    **SO THAT** I can include it in the monthly operational report.
*   **AS A** DevOps Engineer,
    **I WANT TO** download a CSV of all downtime reports for a specific application,
    **SO THAT** I can perform a deep-dive analysis in Excel.
*   **AS A** Compliance Officer,
    **I WANT TO** select a custom date range for exporting deployment records,
    **SO THAT** I can provide evidence of change management during an audit.

### System Management
*   **AS AN** Administrator,
    **I WANT TO** view a summary of system uptime based on the reports,
    **SO THAT** I can report SLAs to stakeholders.
*   **AS A** User,
    **I WANT TO** see beautiful animations when navigating between deployment logs and downtime reports,
    **SO THAT** the experience of managing "unfun" tasks like downtime reporting feels premium and modern.
