# Frontend Design & Animations - DevOps Tracker

## Design Philosophy
The DevOps Tracker should not look like a boring admin tool. It should feel like a **modern, high-tech command center**. 
*   **Theme**: Dark mode by default with vibrant accents (Cyberpunk Green, Alert Red, Warning Amber).
*   **Typography**: Clean sans-serif (Inter or Roborto) for data, Mono (JetBrains Mono) for paths and logs.
*   **Aesthetics**: Glassmorphism, subtle gradients, and glowing borders for active cards.

## Page Layouts

### 1. Dashboard (The Command Center)
*   **Main View**: A grid of "Status Cards" for each application.
*   **Activity Wall**: A scrolling list of the latest deployments.
*   **Issue Tracker**: A highlighted section for recent downtime reports.

### 2. Deployment Log Table
*   **Design**: A sleek, paginated table with row-hover highlights.
*   **Animations**: Staggered entry for rows (Framer Motion `staggerChildren`).
*   **Interactive**: Clicking a row opens a side-panel with full description and path details.

### 3. Downtime Report Submission
*   **Design**: A multi-step form or a clean industrial-style form.
*   **Feedback**: Real-time validation with subtle shake animations on errors.

### 4. Export Management & Reporting
*   **Export Bar**: A fixed or floating action bar in the Deployment and Downtime views.
*   **Date Range Picker**: A custom, stylish calendar component for selecting start and end dates.
*   **Action Buttons**: 
    *   `Download CSV` button with a spreadsheet icon.
    *   `Download PDF` button with a document icon.
*   **Visual Feedback**: A "Generating Report..." overlay with a progress ring animation during export processing.

## Animation Strategy (TanStack & Framer Motion)

### 1. Page Transitions
*   **Implementation**: Using `AnimatePresence` from Framer Motion tied to TanStack Router's route changes.
*   **Effect**: Smooth "Slide and Fade" transitions between Deployments and Downtime pages.

### 2. Data Loading (TanStack Query)
*   **Skeleton Screens**: Pulsing glassmorphic skeletons while data is fetching.
*   **Transition**: When data arrives, items should "pop" in with a slight scale animation.

### 3. Interactive Micro-animations
*   **Buttons**: Scale down 5% on click, gentle hover glow.
*   **Severity Badges**: 
    *   **High**: Pulsing "heartbeat" glow.
    *   **Medium**: Steady bright amber.
    *   **Low**: Soft dim blue.
*   **Submit Success**: A confetti-like burst or a "checkmark" animation from Lottie.

### 4. Hover Effects
*   Cards should lift slightly (translate -5px) and increase shadow/glow when hovered.
*   Text paths should highlight in a vibrant color.

## Toolkit
*   **Framer Motion**: For all layout transitions and manual animations.
*   **Lucide React**: Minimalist icons with slight movement on hover.
*   **Lottie-react**: For complex success/error state animations.
