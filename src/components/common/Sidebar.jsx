import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, Pill, ShoppingCart, X, BarChart3, Settings, HelpCircle } from 'lucide-react';
import { ROUTES } from '../../utils/constants';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const menuItems = [
    { path: ROUTES.DASHBOARD, icon: Home, label: 'Dashboard', color: 'from-blue-500 to-blue-600' },
    { path: ROUTES.USERS, icon: Users, label: 'Users', color: 'from-green-500 to-green-600' },
    { path: ROUTES.MEDICINES, icon: Pill, label: 'Medicines', color: 'from-purple-500 to-purple-600' },
    { path: ROUTES.ORDERS, icon: ShoppingCart, label: 'Orders', color: 'from-orange-500 to-orange-600' },
  ];

  const bottomItems = [];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden animate-fadeIn"
          onClick={closeSidebar}
        />
      )}
      
      <aside className={`
        fixed top-0 left-0 z-50 w-72 h-full bg-white shadow-lg transform transition-all duration-500 ease-out border-r border-gray-200
        lg:relative lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-3">
            <div className="bg-gray-200 p-2 rounded-lg">
              <Pill className="text-gray-600" size={24} />
            </div>
            <div className="text-gray-800">
              <h2 className="text-lg font-bold">MediStore</h2>
              <p className="text-xs text-gray-600">Admin Panel</p>
            </div>
          </div>
          <button 
            onClick={closeSidebar} 
            className="p-2 hover:bg-gray-200 rounded-lg transition-all duration-300 lg:hidden"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <div className="mb-6">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-3">Main Menu</p>
            <ul className="space-y-1">
              {menuItems.map((item, index) => (
                <li key={item.path} className="animate-slideUp" style={{ animationDelay: `${index * 100}ms` }}>
                  <NavLink
                    to={item.path}
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `sidebar-item ${isActive ? 'active' : ''} group relative overflow-hidden`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className={`p-2 rounded-lg ${isActive ? 'bg-gray-100' : 'bg-gray-50 group-hover:bg-gray-100'} transition-all duration-300`}>
                          <item.icon size={20} className={isActive ? 'text-gray-700' : 'text-gray-600 group-hover:text-gray-700'} />
                        </div>
                        <span className={`font-medium ${isActive ? 'text-gray-800' : 'text-gray-700 group-hover:text-gray-800'} transition-all duration-300`}>
                          {item.label}
                        </span>
                        {isActive && (
                          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gray-400 rounded-l-full"></div>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;