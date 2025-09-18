import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  IoHome, IoHomeOutline, 
  IoNotifications, IoNotificationsOutline, 
  IoPerson, IoPersonOutline, 
  IoChatbox, IoChatboxOutline 
} from "react-icons/io5";

const navItems = [
  {
    path: '/admin/dashboard',
    label: 'Dashboard',
    activeIcon: <IoHome className="h-6 w-6" />,
    inactiveIcon: <IoHomeOutline className="h-6 w-6" />,
  },
  {
    path: '/admin/notifications',
    label: 'Notifications',
    activeIcon: <IoNotifications className="h-6 w-6" />,
    inactiveIcon: <IoNotificationsOutline className="h-6 w-6" />,
  },
  {
    path: '/admin/profile',
    label: 'Profile',
    activeIcon: <IoPerson className="h-6 w-6" />,
    inactiveIcon: <IoPersonOutline className="h-6 w-6" />,
  },
  {
    path: '/admin/suggestions',
    label: 'Suggestions',
    activeIcon: <IoChatbox className="h-6 w-6" />,
    inactiveIcon: <IoChatboxOutline className="h-6 w-6" />,
  },
];

const BottomNavAdmin = () => {
  const location = useLocation();

  return (
    <nav 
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

export default BottomNavAdmin;