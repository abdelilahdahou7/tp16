# Banque GraphQL React Client

This project is a React frontend for the Banque Service (TP15), built with GraphQL and Apollo Client.

## Features

- **GraphQL Integration**: Uses Apollo Client to consume GraphQL APIs.
- **Components**:
  - `AccountList`: Fetches and displays the list of accounts.
  - `CreateAccountForm`: Allows creating new accounts (COMPTE_COURANT or EPARGNE).
- **Styling**: Modern, responsive UI with Tailwind CSS (Glassmorphism effect).

## Prerequisites

- Node.js installed.
- The Spring Boot backend (TP15) running on port 8082 with CORS enabled for `localhost:3000`.

## Installation & Running

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Start the application**:
    ```bash
    npm start
    ```
    The app will open at `http://localhost:3000`.

## Screenshots

### 1. Creating an Account
The creation form allows selecting the account type and setting an initial balance.

![Creation Form](react_creation.png)

### 2. List of Accounts
Displays all accounts fetched from the GraphQL backend.

![Account List](react_success.png)
