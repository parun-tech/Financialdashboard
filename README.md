# FinFlow - Finance Dashboard

## Overview
FinFlow is a clean, interactive finance dashboard interface built to track and understand personal or business financial activities. It provides a visual summary of income, expenses, and current balance, alongside a detailed transaction list and dynamic data insights.

This project was developed strictly as a frontend evaluation to demonstrate functional user interface design, React component structuring, context-based state management, and responsive layouts.

## Features
- **Dashboard Overview**: Quick visual summary cards of Total Balance, Income, and Expenses, backed by a time-based 'Balance Trend' chart and categorical 'Spending Breakdown' pie chart.
- **Transactions Section**: A comprehensive list of transactions supporting basic operations. Features a search bar and category/type specific filtering to find transactions easily.
- **Basic Role-Based UI (Simulation)**:
  - *Viewer Mode*: Has read-only access to the dashboard visual data and transactions.
  - *Admin Mode*: Unlocks full abilities to Add, Edit, or Delete transactions from the system.
- **Data Insights Section**: Automatically calculates key observations, such as highlighting the highest spending categories or comparing ongoing expenses month-over-month.
- **Dark/Light Mode**: A full application theme toggler to accommodate user viewing preferences.
- **Responsive Layout**: Adapts gracefully across desktop and mobile screens.

## Technical Approach & Setup
- **Framework**: Built with React (v19) and Vite.
- **Styling**: Vanilla CSS utilizing custom CSS Variables for themes, with a focus on modern "glassmorphism" aesthetic touches.
- **Charts / Icons**: Powered by `recharts` for interactive graphing and `lucide-react` for simple, scalable iconography.

## Setup Instructions
To run this project locally, ensure you have Node.js installed.

1. **Navigate to the project directory**:
   ```bash
   # Make sure you are in the Dashboard folder
   cd Dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **View the Application**:
   Open your browser and navigate to the local URL provided by Vite in the terminal (e.g., `http://localhost:5173`).

## State Management Approach
For handling complex logic cleanly without requiring external libraries like Redux, this dashboard employs the **React Context API** (`DashboardContext`).

Key state areas handled by Context:
1. **Source of Truth**: Manages the mock transactions list and performs CRUD actions (Add, Delete, Update).
2. **Global UI State**: Keeps track of the current theme (light/dark), the currently selected user role (Admin/Viewer), and sidebar tab navigations (`currentView`).
3. **Derived Filter States**: Stores input constraints (Search term, Category choice, Transaction Type). The `filteredTransactions` list and financial `summary` are dynamically computed using `useMemo()` to guarantee high performance when rendering charts and tables.
