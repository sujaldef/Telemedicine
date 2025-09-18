import Greeting from "./components/Greeting";
import FamilySection from "./components/FamilySection";
import ServicesSection from "./components/ServicesSection";
import BottomNav from "../../../components/layout/BottomNav";
import { IoSearch, IoOptionsOutline } from "react-icons/io5";
import UpcomingAppointment from "./components/UpcomingAppointment";

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col " style={{ backgroundColor: 'var(--background-main)' }}>
      <Greeting />
      
      {/* Search Bar */}
      <div className="relative my-4 mx-4">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <IoSearch className="h-5 w-5" style={{ color: 'var(--text-light)' }} />
        </div>
        <input
          type="text"
          placeholder="Search doctor, drugs..."
          className="w-full bg-white py-3 pl-10 pr-4 rounded-lg border focus:outline-none focus:ring-2"
          style={{ borderColor: 'var(--border-color)', ringColor: 'var(--primary-color)' }}
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
          <button className="p-1.5 rounded-lg" style={{ backgroundColor: 'var(--primary-color-light)' }}>
            <IoOptionsOutline className="h-5 w-5" style={{ color: 'var(--primary-color)' }}/>
          </button>
        </div>
      </div>
      
      <FamilySection />
      <ServicesSection />
      <UpcomingAppointment/>
      <BottomNav />
    </div>
  );
};

export default Dashboard;
