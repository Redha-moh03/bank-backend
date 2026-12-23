# Bank Backend API

## Overview

This repository contains the Node.js, Express and MongoDB backend for **Bank**, a banking app where users manage accounts, cards and transfers, and admins manage users.

## Related Links

- **Backend API:** Deployed Backend URL
- **Frontend Application:** Deployed Frontend URL
- **Frontend Repository:** https://github.com/redha-moh03/bank-frontend

## Technologies Used

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens
- bcrypt
- dotenv
- Morgan
- CORS
- express-rate-limit
- Nodemailer

## Features

- User registration and login
- Authentication middleware and role-based authorization (`user` / `admin`)
- Checking and savings accounts with IBANs
- Money transfers between accounts
- Debit and credit cards
- Savings prize draws
- Admin user management and statistics
- MongoDB relationships
- Rate limiting
- Error handling with status codes

## Project Structure

```text
bank-backend/
├── config/
├── controllers/
├── helper/
├── middleware/
├── models/
├── routes/
├── admin.js
└── server.js
```

### Folder Responsibilities

| Folder        | Purpose                                              |
| ------------- | ---------------------------------------------------- |
| `config`      | Database connection                                  |
| `controllers` | HTTP request and response handling                   |
| `helper`      | IBAN, card number and email helpers                  |
| `middleware`  | Authentication, roles, ID validation and rate limits |
| `models`      | Mongoose schemas and models                          |
| `routes`      | Express route definitions                            |
| `admin.js`    | Creates the admin user                               |
| `server.js`   | Express setup and server startup                     |

## Getting Started

### Prerequisites

Install:

- Node.js
- MongoDB locally or a MongoDB Atlas account

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/redha-moh03/bank-backend.git
cd bank-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create `.env` in the root directory:

```env
PORT=3000
MONGODB_URI=your-connection-string
CLIENT_URL=http://localhost:5173
JWT_SECRET=unique-password-no-one-would-guess
ADMIN_USERNAME=
ADMIN_PASSWORD=
ADMIN_CPR=
ADMIN_EMAIL=
SMTP_USER=
SMTP_PASS=
```

### 4. Start the development server

```bash
npm install -g nodemon
npm run dev
```

The API should be available at:

```text
http://localhost:3000
```

## Database Models

Every model also has `createdAt` and `updatedAt`, generated automatically.

### User

| Field            | Type    | Rules                                |
| ---------------- | ------- | ------------------------------------ |
| `username`       | String  | Required, unique, trimmed, lowercase |
| `hashedPassword` | String  | Required, hashed                     |
| `role`           | String  | `user` (default) or `admin`          |
| `cpr`            | String  | Required, unique, 9 characters       |
| `email`          | String  | Required, unique, trimmed            |
| `suspended`      | Boolean | Default `false`                      |

### Checking

| Field           | Type     | Rules                      |
| --------------- | -------- | -------------------------- |
| `user`          | ObjectId | Required, unique, ref User |
| `iban`          | String   | Required, unique           |
| `accountNumber` | Number   | Required, unique           |
| `balance`       | Number   | Default 10, minimum 0      |

### Savings

| Field           | Type     | Rules                      |
| --------------- | -------- | -------------------------- |
| `user`          | ObjectId | Required, unique, ref User |
| `iban`          | String   | Required, unique           |
| `accountNumber` | Number   | Required, unique           |
| `balance`       | Number   | Default 10, minimum 0      |

### Card

| Field        | Type     | Rules                                          |
| ------------ | -------- | ---------------------------------------------- |
| `user`       | ObjectId | Required, ref User, one card per type          |
| `type`       | String   | `debit` or `credit`                            |
| `cardNumber` | String   | Required, unique                               |
| `expiry`     | String   | Required                                       |
| `status`     | String   | `pending` (default), `approved` or `suspended` |
| `limit`      | Number   | Default 0, minimum 0                           |

### Transfer

| Field      | Type     | Rules                 |
| ---------- | -------- | --------------------- |
| `user`     | ObjectId | Required, ref User    |
| `userIban` | String   | Required              |
| `amount`   | Number   | Required, minimum 0.1 |

### Prize

| Field           | Type     | Rules                  |
| --------------- | -------- | ---------------------- |
| `prize`         | Number   | Required, minimum 100  |
| `winner`        | ObjectId | Ref User, default null |
| `winnerEntries` | Number   | Set when drawn         |
| `totalEntries`  | Number   | Set when drawn         |
| `drawnAt`       | Date     | Set when drawn         |

## Entity Relationships

![ERD](docs/erd.png)

## API Base URL

Local development:

```text
http://localhost:3000
```

Production:

```text
https://your-deployed-api.com
```

## Endpoints

### Auth (User)

| Method | Endpoint         | Access        | Description      |
| ------ | ---------------- | ------------- | ---------------- |
| `POST` | `/auth/sign-up`  | Public        | Register         |
| `POST` | `/auth/sign-in`  | Public        | Log in           |
| `GET`  | `/auth/me`       | Authenticated | Get current user |
| `PUT`  | `/auth/password` | Authenticated | Change password  |
| `PUT`  | `/auth/email`    | Authenticated | Change email     |

### Checking

| Method   | Endpoint             | Access        | Description        |
| -------- | -------------------- | ------------- | ------------------ |
| `POST`   | `/checkings`         | Authenticated | Open account       |
| `GET`    | `/checkings/details` | Authenticated | Get own account    |
| `DELETE` | `/checkings`         | Authenticated | Delete own account |
| `GET`    | `/checkings`         | Admin         | Get all accounts   |

### Savings

| Method   | Endpoint           | Access        | Description        |
| -------- | ------------------ | ------------- | ------------------ |
| `POST`   | `/savings`         | Authenticated | Open account       |
| `GET`    | `/savings/details` | Authenticated | Get own account    |
| `DELETE` | `/savings`         | Authenticated | Delete own account |
| `GET`    | `/savings`         | Admin         | Get all accounts   |

### Card

| Method   | Endpoint         | Access        | Description         |
| -------- | ---------------- | ------------- | ------------------- |
| `GET`    | `/cards`         | Authenticated | Get own cards       |
| `POST`   | `/cards/debit`   | Authenticated | Create debit card   |
| `POST`   | `/cards/credit`  | Authenticated | Request credit card |
| `DELETE` | `/cards/:cardId` | Owner         | Delete a card       |

### Transfer

| Method | Endpoint               | Access        | Description        |
| ------ | ---------------------- | ------------- | ------------------ |
| `PUT`  | `/transfers/checkings` | Authenticated | Send from checking |
| `PUT`  | `/transfers/savings`   | Authenticated | Send from savings  |
| `GET`  | `/transfers`           | Authenticated | Get own transfers  |
| `GET`  | `/transfers/admin`     | Admin         | Get all transfers  |

### Prize

| Method | Endpoint  | Access        | Description |
| ------ | --------- | ------------- | ----------- |
| `GET`  | `/prizes` | Authenticated | Get prizes  |

### Admin

| Method   | Endpoint                       | Access | Description             |
| -------- | ------------------------------ | ------ | ----------------------- |
| `GET`    | `/admins/user`                 | Admin  | Get users               |
| `POST`   | `/admins/user`                 | Admin  | Create a user           |
| `GET`    | `/admins/user/:userId`         | Admin  | Get one user            |
| `PUT`    | `/admins/user/:userId/suspend` | Admin  | Suspend a user          |
| `POST`   | `/admins/checking/:userId`     | Admin  | Open checking account   |
| `DELETE` | `/admins/checking/:userId`     | Admin  | Delete checking account |
| `POST`   | `/admins/savings/:userId`      | Admin  | Open savings account    |
| `DELETE` | `/admins/savings/:userId`      | Admin  | Delete savings account  |
| `PUT`    | `/admins/transfer`             | Admin  | Add money               |
| `GET`    | `/admins/transfer`             | Admin  | Get all transfers       |
| `POST`   | `/admins/card/:userId`         | Admin  | Create a card           |
| `GET`    | `/admins/card`                 | Admin  | Get all cards           |
| `PUT`    | `/admins/card/:cardId/status`  | Admin  | Update card status      |
| `GET`    | `/admins/stat/checking`        | Admin  | Checking statistics     |
| `GET`    | `/admins/stat/savings`         | Admin  | Savings statistics      |
| `GET`    | `/admins/stat/credit`          | Admin  | Credit statistics       |
| `POST`   | `/admins/prize`                | Admin  | Create a prize          |
| `GET`    | `/admins/prize`                | Admin  | Get prizes              |
| `PUT`    | `/admins/prize/:prizeId/draw`  | Admin  | Draw a winner           |

## Status Codes

| Status | Meaning in this API                |
| -----: | ---------------------------------- |
|  `200` | Successful request                 |
|  `201` | Resource created                   |
|  `204` | Successful deletion with no body   |
|  `400` | Invalid request                    |
|  `401` | Authentication required or invalid |
|  `403` | Authenticated but not permitted    |
|  `404` | Resource not found                 |
|  `409` | Resource conflict                  |
|  `429` | Too many requests                  |
|  `500` | Unexpected server error            |

## Testing

There are no automated tests yet.

## Future Enhancements

- Automated tests with Jest and Supertest
- Search and filtering

## Team Members

| Name  | GitHub                                        | Responsibilities |
| ----- | --------------------------------------------- | ---------------- |
| Redha | [Redha-moh03](https://github.com/redha-moh03) | Backend API      |

## Credits

Built with the technologies listed above.
