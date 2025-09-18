import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  IoGrid, IoGridOutline,
  IoArchive, IoArchiveOutline,
  IoDocumentText, IoDocumentTextOutline,
  IoChatboxEllipses, IoChatboxEllipsesOutline
} from "react-icons/io5";

// Updated and corrected list of navigation items
const navItems = [
  { 
    path: '/pharmacist/dashboard', 
    label: 'Dashboard', 
    activeIcon: <IoGrid className="h-6 w-6" />, 
    inactiveIcon: <IoGridOutline className="h-6 w-6" /> 
  },
  { 
    path: '/pharmacist/manage-meds', 
    label: 'Inventory', 
    activeIcon: <IoArchive className="h-6 w-6" />, 
    inactiveIcon: <IoArchiveOutline className="h-6 w-6" /> 
  },
  { 
    path: '/pharmacist/req-of-meds', 
    label: 'Requests', 
    activeIcon: <IoDocumentText className="h-6 w-6" />, 
    inactiveIcon: <IoDocumentTextOutline className="h-6 w-6" /> 
  },
  { 
    path: '/pharmacist/suggestions', 
    label: 'Suggestions', 
    activeIcon: <IoChatboxEllipses className="h-6 w-6" />, 
    inactiveIcon: <IoChatboxEllipsesOutline className="h-6 w-6" /> 
  },
];

const BottomNavPhar = () => {
  const location = useLocation();

  return (
    <nav 
      className="fixed bottom-0 left-0 w-full bg-[var(--background-card)] border-t border-[var(--border-color)] p-2 flex justify-around items-center z-40"
      // Added a subtle shadow that casts upwards for a more polished look
      style={{ boxShadow: '0 -4px 6px -1px rgba(0, 0, 0, 0.05)' }}
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        
        return (
          <Link 
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center transition-colors w-1/4 h-14
              ${isActive 
                ? 'text-[var(--primary-color)] font-bold' 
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

export default BottomNavPhar;