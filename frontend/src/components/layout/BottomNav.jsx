import { IoHomeOutline, IoHome, IoShieldCheckmarkOutline, IoShieldCheckmark, IoCallOutline, IoCall } from "react-icons/io5";
import NavLink from "./NavLink";
import NotificationNavItem from "./NotificationNavItem"; // Import the notification nav item

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t p-2 flex justify-around items-center" style={{ borderColor: 'var(--border-color)' }}>
      <NavLink 
        to="/patient/dashboard"
        activeIcon={<IoHome />}
        inactiveIcon={<IoHomeOutline />}
        label="Home"
      />
      <NavLink 
        to="/patient/appointment"
        activeIcon={<IoShieldCheckmark />}
        inactiveIcon={<IoShieldCheckmarkOutline />}
        label="Symptoms"
      />

      <NotificationNavItem badgeCount={3} /> {/* Notifications button */}

      <NavLink 
        to="/patient/emergency"
        activeIcon={<IoCall />}
        inactiveIcon={<IoCallOutline />}
        label="Emergency"
        activeColor="red"
        inactiveColor="red"
      />
    </nav>
  );
};

export default BottomNav;
