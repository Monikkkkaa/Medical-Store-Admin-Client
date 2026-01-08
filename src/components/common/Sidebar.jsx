import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, Pill, ShoppingCart, X } from 'lucide-react';
import { ROUTES } from '../../utils/constants';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const menuItems = [
    { path: ROUTES.DASHBOARD, icon: Home, label: 'Dashboard' },
    { path: ROUTES.USERS, icon: Users, label: 'Users' },
    { path: ROUTES.MEDICINES, icon: Pill, label: 'Medicines' },
    { path: ROUTES.ORDERS, icon: ShoppingCart, label: 'Orders' },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}
      
      <aside className={`
        fixed top-0 left-0 z-50 w-64 h-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between p-4 border-b lg:hidden">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button onClick={closeSidebar} className="p-2 hover:bg-gray-100 rounded-lg">
            <X size={20} />
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-600 border-r-2 border-primary-600'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`
                  }
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;