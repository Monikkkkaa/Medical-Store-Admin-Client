import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, LogOut, User } from 'lucide-react';
import { logout } from '../../store/slices/authSlice';

const Navbar = ({ toggleSidebar }) => {
  const dispatch = useDispatch();
  const { admin } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 sticky top-0 z-50">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 lg:hidden transition-colors"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-800">Medical Store Admin</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Admin Profile */}
          <div className="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
            <div className="bg-blue-500 w-8 h-8 rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-800">{admin?.email}</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
          >
            <LogOut size={16} />
            <span className="hidden sm:block">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;