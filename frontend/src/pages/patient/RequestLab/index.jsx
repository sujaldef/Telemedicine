import LabRequestForm from "./components/LabRequestForm";
import { IoArrowBack } from "react-icons/io5";


const RequestLab = () => {
  

  return (
    <div className="min-h-screen bg-[var(--background-main)] flex flex-col ">
      

     {/* Lab Request Cards */}
      <LabRequestForm />
    </div>
  );
};

export default RequestLab;
