# UI Feedback & Messaging - DevOps Tracker

## Notification System
We will use a central Toast system for all transient messages.

### 1. Success Messages
*   **Deployment Logged**: "🚀 Deployment successfully recorded! Entry ID: [UUID]"
*   **Downtime Reported**: "⚠️ Incident report submitted. Stay alerted."
*   **Data Refreshed**: "✨ Dashboard updated with latest data."
*   **Export Complete**: "📂 Report generated! Your download should start automatically."

### 2. Error States
*   **API Offline**: "🔴 Connection Lost. Backend at [URL] is unreachable."
*   **Validation Failed**: "❌ Missing required fields. Please check the Application Name."
*   **Unexpected Error**: "💥 Something went wrong on our end. Please try again."

## Modal & Pop-up Dialogs
*   **Confirm Delete**: "Are you sure you want to remove this log? This action is permanent."
*   **Issue Details**: A modal that slides from the right, showing deep-dive history of a specific downtime.

## Empty Page States
When no data is available, we avoid a blank screen. Instead, we use "Engaging Vacuums".

### 1. No Deployments
*   **Illustration**: A "sleeping" server or a clean empty terminal.
*   **Text**: "No deployments recorded yet. Time to ship some code?"
*   **Call to Action**: A prominent "Log New Deployment" button.

### 2. No Downtimes (The Best State!)
*   **Illustration**: A "happy" green heart monitor or a sunny sky.
*   **Text**: "System is steady. No downtime reports in the last [X] days."
*   **Call to Action**: "Keep it up! Click here to report an issue if things go south."

### 3. Search No Results
*   **Illustration**: A detective glass over an empty log.
*   **Text**: "We couldn't find any records for '[Search Query]'."

## Feedback UI Components
*   **Loading Spinner**: A custom SVG spinner that looks like a rotating gear or a progress ring with a glow.
*   **Progress Bars**: When submitting a large report, a thin top-of-screen progress bar (NProgress style).
*   **Pulsing Dots**: For real-time "active" connections to the backend.
