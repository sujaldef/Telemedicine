import { Link } from "react-router-dom";
import { FaCapsules, FaFlask } from "react-icons/fa6";
import doctorImg from '../../../../assets/doctor.jpg'; // Adjust the path based on your project structure

const ServicesSection = () => {
  return (
    <div className="mb-6">
      <h2 className="text-lg mx-4 font-bold mb-4" style={{ color: 'var(--text-dark)' }}>Our Services</h2>
      
      <Link to="/patient/appointment" className="text-white p-5 rounded-2xl mb-4 mx-4 block relative overflow-hidden" style={{ backgroundColor: 'var(--primary-color)' }}>
        <div className="relative z-10">
          <h3 className="text-xl font-bold">Get the care you deserve.</h3>
          <span className="mt-3 inline-flex items-center bg-white font-semibold py-2 px-4 rounded-lg text-sm" style={{ color: 'var(--primary-color)' }}>
            Book Appointment
          </span>
        </div>
        <img
          src={doctorImg}
          alt="Doctors"
          className="absolute bottom-0 rounded-t-4xl right-0 w-28 h-auto z-0"
        />
      </Link>
      
      <div className="grid grid-cols-2 gap-4 mx-4">
        <Link to="/patient/pharmacy" className="bg-white p-4 rounded-xl flex flex-col items-center justify-center shadow-sm border" style={{ borderColor: 'var(--border-color)' }}>
          <FaCapsules className="w-8 h-8 mb-2" style={{ color: 'var(--primary-color)' }}/>
          <span className="text-sm font-medium text-center" style={{ color: 'var(--text-medium)' }}>Check Medicines</span>
        </Link>
        <Link to="/patient/lab" className="bg-white p-4 rounded-xl flex flex-col items-center justify-center shadow-sm border" style={{ borderColor: 'var(--border-color)' }}>
          <FaFlask className="w-8 h-8 mb-2" style={{ color: 'var(--primary-color)' }}/>
          <span className="text-sm font-medium text-center" style={{ color: 'var(--text-medium)' }}>Book a Lab Report</span>
        </Link>
      </div>
    </div>
  );
};

export default ServicesSection;