# Medical Store Admin Panel - Frontend

A modern React.js frontend for the Medical Store Admin Panel with Tailwind CSS and Redux Toolkit.

## Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **State Management**: Redux Toolkit for efficient state management
- **Authentication**: JWT-based admin authentication
- **Dashboard**: Real-time statistics and analytics
- **User Management**: View and manage users with search and pagination
- **Medicine Management**: Full CRUD operations with image upload
- **Order Management**: View and update order status
- **Responsive Design**: Mobile-first responsive design
- **Toast Notifications**: User-friendly notifications

## Tech Stack

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Update `.env` file if needed:
   ```env
   REACT_APP_API_URL=https://medical-store-admin-server.onrender.com/api
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
client/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── styles/          # Global CSS and theme
│   ├── components/
│   │   ├── common/          # Reusable components
│   │   ├── dashboard/       # Dashboard components
│   │   ├── users/           # User components
│   │   ├── medicines/       # Medicine components
│   │   └── orders/          # Order components
│   ├── pages/
│   │   ├── auth/            # Authentication pages
│   │   ├── dashboard/       # Dashboard page
│   │   ├── users/           # User management
│   │   ├── medicines/       # Medicine management
│   │   └── orders/          # Order management
│   ├── store/
│   │   ├── slices/          # Redux slices
│   │   └── index.js         # Store configuration
│   ├── services/            # API services
│   ├── utils/               # Helper functions
│   ├── routes/              # Route configuration
│   ├── App.jsx              # Main app component
│   └── index.js             # Entry point
├── .env                     # Environment variables
├── package.json
└── README.md
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Key Features

### Authentication
- Admin login with email/password
- JWT token management
- Protected routes
- Auto-logout on token expiry

### Dashboard
- Real-time statistics (users, medicines, orders)
- Low stock alerts
- Recent orders overview
- Responsive stat cards

### User Management
- View all users with pagination
- Search functionality
- Enable/disable user accounts
- User details display

### Medicine Management
- Add new medicines with image upload
- View medicines with search and filters
- Low stock indicator
- Delete medicines
- Stock management

### Order Management
- View all orders with filtering
- Update order status
- Order details view
- Status-based filtering

## Default Admin Credentials

- **Email**: admin@medicalstore.com
- **Password**: admin123

## Deployment

The frontend can be deployed on:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

Make sure to:
1. Update `REACT_APP_API_URL` for production
2. Build the project with `npm run build`
3. Deploy the `build` folder

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request