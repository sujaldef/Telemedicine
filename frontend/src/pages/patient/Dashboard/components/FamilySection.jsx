import { Link } from "react-router-dom";
import { FaFileMedical, FaUsers } from "react-icons/fa6";

const FamilySection = () => {
  return (
    <div className="mb-6">
      <h2 className="text-lg mx-4 font-bold mb-4" style={{ color: 'var(--text-dark)' }}>Family & History</h2>
      
      <div className="grid grid-cols-2 gap-4 mx-4">
        <Link to="/patient/history" className="bg-white p-4 rounded-xl flex flex-col items-center justify-center shadow-sm border" style={{ borderColor: 'var(--border-color)' }}>
          <FaFileMedical className="w-8 h-8 mb-2" style={{ color: 'var(--primary-color)' }}/>
          <span className="text-sm font-medium" style={{ color: 'var(--text-medium)' }}>History</span>
        </Link>
        <Link to="/patient/family" className="bg-white p-4 rounded-xl flex flex-col items-center justify-center shadow-sm border" style={{ borderColor: 'var(--border-color)' }}>
          <FaUsers className="w-8 h-8 mb-2" style={{ color: 'var(--primary-color)' }}/>
          <span className="text-sm font-medium" style={{ color: 'var(--text-medium)' }}>Family</span>
        </Link>
      </div>
    </div>
  );
};

export default FamilySection;
