# Lamen Hospital Chatbot System

A comprehensive hospital management system with an integrated chatbot for patient assistance.

## Features

- **User Authentication**: Login/Signup for patients, doctors, and admins
- **Appointment Booking**: Schedule and manage appointments
- **Doctor Management**: Browse doctors by specialization and department
- **Department Information**: Hospital departments and services
- **Billing System**: Track and manage patient bills
- **Lab Tests**: Order and track lab test results
- **Prescriptions**: Digital prescription management
- **Real-time Chat**: AI-powered chatbot for patient assistance
- **Admin Dashboard**: Comprehensive admin panel for hospital management
- **Profile Management**: User profile and settings

## Project Structure

```
lamen-hospital-bot/
├── src/
│   ├── controllers/          # Request handlers
│   ├── models/              # Database models
│   │   ├── User.js
│   │   └── index.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── appointments.js
│   │   ├── doctors.js
│   │   ├── departments.js
│   │   ├── billing.js
│   │   ├── lab.js
│   │   ├── prescriptions.js
│   │   ├── chat.js
│   │   └── admin.js
│   ├── middleware/          # Custom middleware
│   │   └── auth.js
│   ├── services/            # Business logic
│   │   └── chatService.js
│   ├── utils/               # Utility functions
│   └── config/              # Configuration files
│       └── database.js
├── public/                  # Static files
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── chat.js
│   ├── images/
│   └── uploads/
├── views/                   # HTML templates
│   ├── admin/
│   ├── patient/
│   ├── doctor/
│   └── shared/
│       └── chat.html
├── tests/                   # Test files
│   ├── unit/
│   └── integration/
├── docs/                    # Documentation
├── scripts/                 # Utility scripts
├── server.js               # Main server file
├── package.json
└── .env
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/hospital-bot
   JWT_SECRET=your-secret-key-here
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

4. Start MongoDB service

5. Run the application:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Appointments
- `POST /api/appointments` - Book appointment
- `GET /api/appointments` - Get user appointments
- `PATCH /api/appointments/:id/status` - Update appointment status

### Doctors
- `GET /api/doctors` - Get all doctors

### Departments
- `GET /api/departments` - Get all departments

### Billing
- `GET /api/billing` - Get user bills

### Lab Tests
- `GET /api/lab` - Get user lab tests

### Prescriptions
- `GET /api/prescriptions` - Get user prescriptions

### Chat
- `GET /api/chat/history` - Get chat history

### Admin
- `GET /api/admin/dashboard` - Get admin dashboard stats

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT
- **Real-time Communication**: Socket.io
- **Frontend**: HTML, CSS, JavaScript
- **File Upload**: Multer
- **Email**: Nodemailer

## Development

- Use `npm run dev` for development with nodemon
- Run tests with `npm test`
- Follow the existing code structure and patterns

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request