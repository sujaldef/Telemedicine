import { Link } from "react-router-dom";
import { IoMdNotificationsOutline } from "react-icons/io";
import { FaRegUserCircle } from "react-icons/fa";
import user from "../../../../assets/user.jpg";
const Greeting = () => {
  return (
    <div
      className="flex justify-between items-center p-3 rounded-b-xl shadow-sm "
      style={{ backgroundColor: "var(--primary-color)" }}
    >
      {/* User info */}
      <div className="flex items-center">
        <img
          src={user}
          alt="User profile"
          className="w-12 h-12 rounded-full mr-4 object-cover"
        />
        <div>
          <h1
            className="text-2xl font-bold"
            style={{ color: "var(--primary-text-color)" }}
          >
            Hi, Ram
          </h1>
        </div>
      </div>

      {/* Notifications & Profile */}
      <div className="flex items-center space-x-4">
        <Link to="/patient/notifications" className="relative">
          <IoMdNotificationsOutline
            className="h-7 w-7"
            style={{ color: "var(--primary-text-color)" }}
          />
          <span className="absolute top-0.5 right-0.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
        </Link>
        <Link to="/patient/profile">
          <FaRegUserCircle
            className="h-7 w-7"
            style={{ color: "var(--primary-text-color)" }}
          />
        </Link>
      </div>
    </div>
  );
};

export default Greeting;
