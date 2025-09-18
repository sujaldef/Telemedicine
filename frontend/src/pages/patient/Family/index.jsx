import { useState } from "react";
import { Link } from "react-router-dom";
import BottomNav from "../../../components/layout/BottomNav";
import AddMemberCard from "./components/AddMemberCard";
import FamilyMemberCard from "./components/FamilyMemberCard";
import SortingBar from "./components/SortingBar";
import user from "../../../assets/user.jpg"; // Import user image
import familypic from "../../../assets/familypic.jpg"; // Import background image
const Family = () => {
  const [familyMembers, setFamilyMembers] = useState([
    { name: "Sita", relation: "Mother", imageUrl: user, age: 55, sex: "Female" },
    { name: "Lakshmi", relation: "Sister", imageUrl: user, age: 28, sex: "Female" },
    { name: "Ganesh", relation: "Father", imageUrl: user, age: 60, sex: "Male" },
  ]);

  const handleAddMember = (newMember) => {
    setFamilyMembers((prev) => [...prev, { ...newMember, id: Date.now() }]);
  };

  const handleUpdateMember = (updatedMember) => {
    setFamilyMembers((prev) =>
      prev.map((m) => (m.name === updatedMember.name ? { ...m, ...updatedMember } : m))
    );
  };

  const handleSearch = (searchTerm) => {
    const filtered = familyMembers.filter(
      (member) =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.relation.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFamilyMembers((prev) => (searchTerm ? filtered : prev));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[var(--background-main)]">
      <header className="bg-[var(--primary-color)] text-[var(--primary-text-color)] p-4 flex items-center gap-4 shadow-md">
        <Link to="/patient/dashboard" className="text-[var(--primary-text-color)]">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className="text-xl font-bold font-display">Family Members</h1>
      </header>
      <div className="relative w-full bg-cover bg-center mb-6" style={{ backgroundImage: `url(${familypic})`, height: "200px" }}>
        <div className="absolute inset-x-0 bottom-4 flex justify-center">
          <AddMemberCard onAddMember={handleAddMember} />
        </div>
      </div>
      <div className="px-4 pb-4">
        <SortingBar onSearch={handleSearch} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {familyMembers.map((member) => (
            <FamilyMemberCard
              key={member.name}
              name={member.name}
              relation={member.relation}
              imageUrl={member.imageUrl}
              age={member.age}
              sex={member.sex}
              onUpdate={handleUpdateMember}
            />
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default Family;