# 🎟️ EventBook – Full-Stack Event Booking Platform

EventBook is a full-stack MERN event booking platform that allows users to explore events, book tickets, and track booking statuses. It provides an admin dashboard for managing events, verifying bookings, and handling payments.

## Features

- **Authentication:** Secure registration and login using JWT and bcrypt.
- **Email OTP Verification:** OTP verification during account registration and ticket booking.
- **Role-Based Access:** Separate permissions for Admin and Users.
- **Event Management:** Create, edit, and delete free and paid events with descriptions, images, dates, categories, and seat capacity.
- **Booking System:** OTP-secured booking requests, seat availability validation, and overbooking prevention.
- **Booking Management:** Admins can approve or reject booking requests and update payment statuses.
- **User Dashboard:** View personal bookings, track statuses, and cancel bookings.
- **Admin Dashboard:** Manage events, bookings, and payment information.
- **Analytics:** Track pending requests, total revenue, and confirmed paid bookings.
- **Email Notifications:** Automated booking confirmation emails using Nodemailer.
- **Responsive UI:** Interactive interface built with Tailwind CSS.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Email Service | Nodemailer |
| API Communication | Axios, REST APIs |
| Development Tools | Git, GitHub, Concurrently |

## Setup Instructions

### Prerequisites

- Node.js
- MongoDB Community Server

### 1. Configure Environment Variables

Create a `server/.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
PORT=5000
```

Replace the placeholder values with your own configuration. You can change `PORT` if port 5000 is already in use on your machine.

### 2. Install Dependencies

From the project root:

```bash
npm install
```

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

### 3. Run the Application

Return to the project root:

```bash
cd ..
npm run dev
```

Both frontend and backend start together using `concurrently`.

- **Frontend:** Open the local URL provided by Vite in the terminal.
- **Backend:** Runs on the port configured in the server environment (`PORT`).

---

**Note:** Ensure your local MongoDB service is running. Use a Gmail App Password for email functionality. Never upload your `.env` file or credentials to GitHub.
