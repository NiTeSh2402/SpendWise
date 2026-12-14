# SpendWise -- Personal Expense Tracker

SpendWise is a full-stack personal expense tracker built with the MERN
stack: MongoDB, Express.js, React.js and Node.js. It helps users manage
income and expenses, review transaction history, visualize spending and
set a monthly budget.

* **Live application:** https://spendwise-frontend-b033.onrender.com
* **Backend API:** https://spendwise-1-51fh.onrender.com
* **GitHub repository:** https://github.com/NiTeSh2402/SpendWise

## Features

* User registration and login with bcrypt password hashing and JWT
authentication.
* Protected API routes using Bearer tokens.
* Add, view, edit and delete transactions.
* Dashboard summary for total balance, income and expenses.
* Search, filter and sort transaction history.
* Expense category and monthly expense charts.
* Monthly budget creation and review.
* MongoDB persistence for application data.

## Technology Stack

Layer            Technology

\---

Frontend         React.js, Vite, JavaScript, CSS
Backend          Node.js, Express.js
Database         MongoDB, Mongoose
Authentication   JSON Web Tokens (JWT), bcrypt
HTTP client      Axios
Charts           Recharts
Deployment       Render

## Architecture

``` text
React frontend (Vite)
       |
       | HTTP requests through Axios
       | Authorization: Bearer <JWT>
       v
Express / Node.js REST API
       |
       +---- Authentication routes and controllers
       +---- Expense routes and controllers
       +---- Budget routes and controllers
       +---- JWT authentication middleware
       |
       v
MongoDB database (Mongoose models)
```

### Request flow

1. A user registers or logs in through the React interface.
2. The backend validates the request and verifies credentials.
3. Passwords are stored as bcrypt hashes. On successful login, the
backend issues a JWT.
4. The frontend stores the token and Axios attaches it to subsequent
API requests.
5. Protected routes verify the token before accessing user-specific
data.
6. Controllers read or update MongoDB documents and return JSON
responses.
7. React updates the interface using the API response.

### Project structure

``` text
SpendWise/
└── client/
    ├── src/
    │   ├── components/
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── ExpenseChart.jsx
    │   │   ├── MonthlyExpenseChart.jsx
    │   │   └── BudgetCard.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── AddExpense.jsx
    │   │   └── EditExpense.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── authService.js
    │   │   ├── expenseService.js
    │   │   └── budgetService.js
    │   ├── styles/
    │   ├── App.jsx
    │   └── main.jsx
    └── server/
        ├── config/
        ├── controllers/
        ├── middleware/
        ├── models/
        ├── routes/
        ├── server.js
        └── package.json
```

## Getting Started

### Prerequisites

* Node.js and npm
* MongoDB local instance or MongoDB Atlas
* Git

### 1\. Clone the repository

``` bash
git clone https://github.com/NiTeSh2402/SpendWise.git
cd SpendWise
```

### 2\. Configure and run the backend

``` bash
cd client/server
npm install
```

Create `client/server/.env`:

``` env
PORT=5000
MONGO\_URI=your\_mongodb\_connection\_string
JWT\_SECRET=your\_long\_random\_secret
NODE\_ENV=development
```

Start the backend:

``` bash
npm run dev
```

The backend runs at `http://localhost:5000` unless another port is
configured. Its root route should respond with
`SpendWise API is running!`.

### 3\. Configure and run the frontend

Open a second terminal:

``` bash
cd client
npm install
```

Create `client/.env`:

``` env
VITE\_API\_URL=http://localhost:5000/api
```

Start the frontend:

``` bash
npm run dev
```

Vite prints the local frontend URL in the terminal (commonly
`http://localhost:5173`).

### 4\. Production environment

Configure the frontend hosting service with:

``` env
VITE\_API\_URL=https://spendwise-1-51fh.onrender.com/api
```

Configure the backend hosting service with:

``` env
MONGO\_URI=your\_mongodb\_atlas\_connection\_string
JWT\_SECRET=your\_long\_random\_secret
NODE\_ENV=production
```

Set secrets in the hosting provider's environment settings, not in
source code. Vite embeds `VITE\_` variables at build time, so rebuild and
redeploy the frontend after changing them.

## API Overview

The backend exposes REST routes under `/api`.

\---

Area                    Base path               Purpose

\---

Authentication          `/api/auth`             Registration, login and
authenticated profile
access

Expenses                `/api/expenses`         Manage the signed-in
user's transactions

Budgets                 `/api/budgets`          Create and retrieve
monthly budgets
---

Protected routes require:

``` http
Authorization: Bearer <JWT>
```

Refer to the route and controller files for the exact HTTP methods and
request fields.

## Validation and Error Handling

* Authentication middleware rejects requests with missing or invalid
tokens.
* Passwords are hashed before storage.
* Backend controllers validate incoming data and return HTTP status
codes and JSON responses.
* Database connection settings are provided through environment
variables.
* Frontend API requests use a shared Axios instance that attaches the
stored token when available.

## Testing Checklist

Run these checks before submitting a release:

* \[ ] Register a new account and log in.
* \[ ] Verify unauthenticated users cannot access protected features.
* \[ ] Add a transaction and confirm the dashboard updates.
* \[ ] Edit and delete a transaction.
* \[ ] Search, filter and sort transactions.
* \[ ] Set a monthly budget and confirm it remains after refreshing or
logging in again.
* \[ ] Verify one user's records are not visible to another user.
* \[ ] Test the deployed frontend with the deployed backend while local
development servers are stopped.

## Screenshots and Demonstration

Add screenshots to a `screenshots/` folder and update these paths:

Screen                   Suggested file

\---

Login / Register         `screenshots/auth.png`
Dashboard                `screenshots/dashboard.png`
Add / Edit Transaction   `screenshots/transaction-form.png`
Monthly Budget           `screenshots/budget.png`

* **Live demonstration:** https://spendwise-frontend-b033.onrender.com

##### \## AI Development Experience – Code0

##### 

##### I used the Code0 VS Code Extension during the development of SpendWise to assist with understanding the application structure, frontend development, backend integration and debugging. I reviewed and tested the suggested implementations before considering them complete.

##### 

\### 1. Application Understanding and Project Structure



\- \*\*Code0 activity:\*\* Used Code0 to understand the MERN application structure and identify the responsibilities of frontend components, backend routes, controllers, models and middleware.

\- \*\*Independent verification:\*\* Reviewed the project folders and source files in VS Code and traced how frontend API services communicate with backend endpoints.

\- \*\*Outcome:\*\* Established a clear understanding of the client-server architecture and separation of application responsibilities.



\### 2. Frontend Component Development



\- \*\*Code0 activity:\*\* Used Code0 for assistance with React components, including the dashboard, transaction management interface and monthly budget component.

\- \*\*Independent verification:\*\* Ran the React application and tested the components in the browser, checking data display, user interactions and updates after adding or editing transactions.

\- \*\*Outcome:\*\* Developed a functional dashboard with transaction management, spending visualizations and monthly budget tracking.



\### 3. Backend API and Database Integration



\- \*\*Code0 activity:\*\* Used Code0 for assistance with Express API routes, controllers, JWT authentication middleware and MongoDB integration.

\- \*\*Independent verification:\*\* Tested registration, login, protected API requests, expense operations and budget operations. Checked API responses and verified that records were stored and retrieved from MongoDB.

\- \*\*Outcome:\*\* Implemented backend functionality for authentication, expense management and monthly budget management.



\### 4. Debugging, Refactoring and Testing



\- \*\*Code0 activity:\*\* Used Code0 to assist with investigating development issues involving API requests, frontend-backend communication and application functionality.

\- \*\*Independent verification:\*\* Checked browser developer tools, backend logs and API responses. Tested the deployed application after resolving configuration issues.

\- \*\*Outcome:\*\* Successfully deployed the frontend and backend and verified that the application works without depending on local development servers.



\### Conclusion



Code0 assisted me throughout the development process. I independently reviewed the implementation, tested application workflows and verified the results to ensure that I understood the functionality delivered.Known Limitations

Update this section to reflect the current implementation. Consider
whether password reset, email verification, multiple currencies or other
features are supported. If budgets act as spending trackers or alerts
rather than restrictions, state that clearly. Only list limitations that
actually apply to this version.

## Future Improvements

Possible enhancements include recurring transactions, downloadable
reports, category-wise budget limits and additional dashboard insights.

## Author

**Nitesh PK** 
GitHub: https://github.com/NiTeSh2402/

