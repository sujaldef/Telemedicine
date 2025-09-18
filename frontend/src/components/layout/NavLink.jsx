import { Link, useLocation } from "react-router-dom";

const NavLink = ({ to, activeIcon, inactiveIcon, label, activeColor, inactiveColor }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  const color = isActive 
    ? activeColor || "var(--primary-color)" 
    : inactiveColor || "var(--text-light)";

  return (
    <Link to={to} className="flex flex-col items-center" style={{ color }}>
      <div className="text-2xl">
        {isActive ? activeIcon : inactiveIcon}
      </div>
      <span className="text-xs font-medium">{label}</span>
    </Link>
  );
};

export default NavLink;
