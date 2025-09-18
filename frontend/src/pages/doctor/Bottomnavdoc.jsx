import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  IoHome, 
  IoHomeOutline, 
  IoPerson, 
  IoPersonOutline, 
  IoNotifications, 
  IoNotificationsOutline, 
  IoAddCircle, 
  IoAddCircleOutline 
} from "react-icons/io5";

const navItems = [
  {
    path: '/doctor/dashboard',
    label: 'Home',
    activeIcon: <IoHome className="h-6 w-6" />,
    inactiveIcon: <IoHomeOutline className="h-6 w-6" />,
  },
  {
    path: '/doctor/profile',
    label: 'Profile',
    activeIcon: <IoPerson className="h-6 w-6" />,
    inactiveIcon: <IoPersonOutline className="h-6 w-6" />,
  },
  {
    path: '/doctor/notifications',
    label: 'Notifications',
    activeIcon: <IoNotifications className="h-6 w-6" />,
    inactiveIcon: <IoNotificationsOutline className="h-6 w-6" />,
  },
  {
    path: '/doctor/suggestions',
    label: 'Suggestions',
    activeIcon: <IoAddCircle className="h-6 w-6" />,
    inactiveIcon: <IoAddCircleOutline className="h-6 w-6" />,
  },
];

const BottomNavDoc = () => {
  const location = useLocation();

  return (
    <nav 
      // --- FIX: Added z-40 to raise the nav bar above other content ---
      className="fixed bottom-0 left-0 w-full bg-[var(--background-card)] border-t border-[var(--border-color)] p-2 flex justify-around items-center z-40"
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        
        return (
          <Link 
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center transition-colors w-1/4 
              ${isActive 
                ? 'text-[var(--primary-color)]' 
                : 'text-[var(--text-light)] hover:text-[var(--primary-color)]'}`
            }
          >
            {isActive ? item.activeIcon : item.inactiveIcon}
            <span className="text-xs mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNavDoc;