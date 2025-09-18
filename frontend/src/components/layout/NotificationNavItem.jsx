import { Link, useLocation } from "react-router-dom";
import { IoMdNotificationsOutline, IoMdNotifications } from "react-icons/io";

const NotificationNavItem = ({ badgeCount = 3 }) => {
  const location = useLocation();
  const isActive = location.pathname === "/patient/notifications";

  return (
    <Link
      to="/patient/notifications"
      className="flex flex-col items-center relative"
      style={{ color: isActive ? "var(--primary-color)" : "var(--text-light)" }}
    >
      <div className="text-2xl">
        {isActive ? <IoMdNotifications /> : <IoMdNotificationsOutline />}
      </div>
      <span className="text-xs font-medium">Notifications</span>
      {badgeCount > 0 && (
        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
          {badgeCount}
        </span>
      )}
    </Link>
  );
};

export default NotificationNavItem;
