# Railway Reservation Booking System

A full-stack Railway Reservation Booking website built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring secure authentication, train search, booking management, and admin panel.

## 🚀 Features

### User Features
- **Authentication System**: Secure JWT-based login/register with password encryption
- **Train Search**: Search trains by source, destination, and date
- **Seat Selection**: Choose from different seat classes (Sleeper, 3AC, 2AC, 1AC)
- **Booking Management**: Complete booking flow with passenger details
- **Payment Integration**: Stripe payment gateway integration
- **Booking History**: View all past and upcoming bookings
- **PNR Check**: Search booking status using PNR number
- **Ticket Cancellation**: Cancel tickets with refund processing
- **Profile Management**: Update user profile and view booking history

### Admin Features
- **Dashboard**: Overview of bookings, revenue, and system statistics
- **Train Management**: Add, edit, and delete train details
- **Booking Management**: View and manage all bookings
- **User Management**: View all registered users
- **Revenue Analytics**: Track total and monthly revenue

### Technical Features
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Real-time Updates**: Dynamic seat availability updates
- **Form Validation**: Comprehensive client and server-side validation
- **Error Handling**: Proper error handling and user feedback
- **Security**: JWT authentication, password encryption, and protected routes

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password encryption
- **jsonwebtoken** - JWT authentication
- **Stripe** - Payment processing
- **Nodemailer** - Email notifications
- **Express Validator** - Input validation

### Frontend
- **React.js** - Frontend framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library
- **React Datepicker** - Date selection
- **Stripe Elements** - Payment form

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Railway_booking
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Environment Configuration

#### Backend Environment Variables

Create a `.env` file in the `backend` directory:

```env
MONGODB_URI=mongodb://localhost:27017/railway_booking
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
JWT_EXPIRE=7d
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
NODE_ENV=development
```

#### Frontend Environment Variables

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### 4. Database Setup

#### Option 1: Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. The application will automatically create the database

#### Option 2: MongoDB Atlas

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in your `.env` file

### 5. Seed the Database

```bash
cd backend
node seedData.js
```

This will create:
- 10 sample trains with different routes
- Admin user: `admin@railway.com` / `admin123`

### 6. Start the Application

#### Development Mode

```bash
# From the root directory
npm run dev
```

This will start both backend (port 5000) and frontend (port 3000) concurrently.

#### Production Mode

```bash
# Build frontend
cd frontend
npm run build

# Start backend
cd ../backend
npm start
```

## 📱 Usage

### User Flow

1. **Register/Login**: Create an account or sign in
2. **Search Trains**: Enter source, destination, and date
3. **Select Train**: Choose from available trains
4. **Book Tickets**: Fill passenger details and select seats
5. **Payment**: Complete payment using Stripe
6. **Confirmation**: Receive booking confirmation with PNR

### Admin Flow

1. **Login**: Use admin credentials (`admin@railway.com` / `admin123`)
2. **Dashboard**: View system overview and statistics
3. **Manage Trains**: Add, edit, or delete train schedules
4. **View Bookings**: Monitor all bookings and user activities
5. **User Management**: View registered users and their details

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Trains
- `GET /api/trains` - Search trains
- `GET /api/trains/:id` - Get train details
- `GET /api/trains/:id/availability` - Check seat availability
- `GET /api/trains/stations/all` - Get all stations
- `GET /api/trains/popular-routes` - Get popular routes

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `GET /api/bookings/:id` - Get booking details
- `GET /api/bookings/pnr/:pnr` - Get booking by PNR
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Admin
- `GET /api/admin/dashboard` - Admin dashboard
- `POST /api/admin/trains` - Add train
- `PUT /api/admin/trains/:id` - Update train
- `DELETE /api/admin/trains/:id` - Delete train
- `GET /api/admin/bookings` - Get all bookings
- `GET /api/admin/users` - Get all users

### Payment
- `POST /api/payment/create-payment-intent` - Create payment intent
- `POST /api/payment/confirm` - Confirm payment
- `POST /api/payment/refund` - Process refund

## 🎨 UI Components

### Pages
- **Home**: Landing page with search functionality
- **Login/Register**: Authentication pages
- **Train Search**: Search and filter trains
- **Train Details**: View train information and seat availability
- **Booking Form**: Passenger details and seat selection
- **Booking History**: User's booking history
- **PNR Check**: Search booking by PNR
- **Profile**: User profile management

### Admin Pages
- **Dashboard**: System overview and analytics
- **Trains**: Train management interface
- **Bookings**: All bookings management
- **Users**: User management interface

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Encryption**: bcrypt password hashing
- **Input Validation**: Server-side validation with express-validator
- **Protected Routes**: Role-based access control
- **CORS Configuration**: Cross-origin resource sharing setup
- **Environment Variables**: Secure configuration management

## 🚀 Deployment

### Backend Deployment (Railway/Render)

1. Connect your GitHub repository
2. Set environment variables
3. Deploy the backend directory
4. Update frontend API URL

### Frontend Deployment (Vercel/Netlify)

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `build`
4. Configure environment variables

### Database Deployment (MongoDB Atlas)

1. Create MongoDB Atlas cluster
2. Configure network access
3. Create database user
4. Update connection string

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact: [your-email@example.com]

## 🎯 Future Enhancements

- [ ] Email notifications for bookings
- [ ] Real-time seat availability updates
- [ ] Mobile app development
- [ ] Advanced filtering and sorting
- [ ] Multi-language support
- [ ] Social media integration
- [ ] Advanced analytics dashboard
- [ ] API rate limiting
- [ ] Automated testing suite

---

**Happy Coding! 🚂✨** 