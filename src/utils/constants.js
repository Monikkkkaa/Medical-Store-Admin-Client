export const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://medical-store-admin-server.onrender.com/api';

export const ORDER_STATUS = {
  PENDING: 'Pending',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  USERS: '/users',
  MEDICINES: '/medicines',
  ORDERS: '/orders',
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
};

export const MESSAGES = {
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logged out successfully',
  OPERATION_SUCCESS: 'Operation completed successfully',
  OPERATION_ERROR: 'Something went wrong',
};