import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiEdit } from "react-icons/fi";
import { FaFileMedical, FaCalendarCheck } from "react-icons/fa6";

const FamilyMemberCard = ({ name, relation, imageUrl, age, sex, onUpdate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name, relation, dob: "", imageUrl, age, sex });

  useEffect(() => {
    const birthYear = new Date().getFullYear() - age;
    setFormData((prev) => ({ ...prev, dob: `${birthYear}-01-01` }));
  }, [age]);

  const handleEditClick = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const calculateAge = (dob) => {
    if (!dob) return age;
    const birthDate = new Date(dob);
    const today = new Date();
    let ageCalc = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) ageCalc--;
    return ageCalc;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const newAge = calculateAge(formData.dob);
    if (newAge >= 0 && newAge <= 150) {
      onUpdate({ ...formData, age: newAge });
      handleCloseModal();
    } else {
      alert("Invalid date of birth.");
    }
  };

  return (
    <div
      className="bg-[var(--background-card)] rounded-xl p-4 border flex items-center gap-4 hover:shadow-xl transition-shadow"
      style={{ borderColor: "var(--border-color)" }}
    >
      <button
        onClick={handleEditClick}
        className="absolute top-3 right-3 p-2 rounded-full hover:bg-[var(--primary-color-light)] transition"
      >
        <FiEdit className="w-5 h-5 text-[var(--primary-color)]" />
      </button>
      <img
        src={formData.imageUrl || "/src/assets/user.jpg"}
        alt={formData.name}
        className="w-16 h-16 rounded-full object-cover border-2"
        style={{ borderColor: "var(--primary-color-light)" }}
      />
      <div className="flex-1">
        <h3 className="text-base font-bold text-[var(--text-dark)] font-display">{formData.name}</h3>
        <p className="text-sm text-[var(--text-light)]">{relation}</p>
        <p className="text-sm text-[var(--text-medium)]">{formData.age} years, {formData.sex}</p>
      </div>
      <div className="flex flex-col gap-2">
        <Link
          to={`/patient/history?member=${formData.name}`}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary-color)] text-[var(--primary-text-color)] text-sm font-medium hover:bg-opacity-90 transition w-full text-center"
        >
          <FaFileMedical className="w-4 h-4" /> History
        </Link>
        <Link
          to={`/patient/appointment?member=${formData.name}`}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary-color)] text-[var(--primary-text-color)] text-sm font-medium hover:bg-opacity-90 transition w-full text-center"
        >
          <FaCalendarCheck className="w-4 h-4" /> Appoint
        </Link>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="absolute inset-0 backdrop-blur-md bg-black/60"></div>
          <div className="bg-[var(--background-card)] rounded-xl p-6 w-[28rem] max-w-full relative z-60 shadow-2xl transform transition-all duration-300 ease-in-out">
            <h2 className="text-2xl font-bold text-[var(--text-dark)] font-display text-center mb-6">
              Edit Family Member
            </h2>
            <div className="grid grid-cols-1 gap-5">
              <label className="block">
                <span className="text-[var(--text-medium)] mb-1">Name</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg bg-[var(--primary-color-light)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                />
              </label>
              <label className="block">
                <span className="text-[var(--text-medium)] mb-1">Relation</span>
                <input
                  type="text"
                  name="relation"
                  value={formData.relation}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg bg-[var(--primary-color-light)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                />
              </label>
              <label className="block">
                <span className="text-[var(--text-medium)] mb-1">Date of Birth</span>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  className="w-full px-4 py-2 border rounded-lg bg-[var(--primary-color-light)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                />
              </label>
              <label className="block">
                <span className="text-[var(--text-medium)] mb-1">Image URL</span>
                <input
                  type="text"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg bg-[var(--primary-color-light)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                />
              </label>
              <label className="block">
                <span className="text-[var(--text-medium)] mb-1">Sex</span>
                <select
                  name="sex"
                  value={formData.sex}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg bg-[var(--primary-color-light)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={handleCloseModal}
                className="px-6 py-2 rounded-lg border text-[var(--text-dark)] hover:bg-[var(--border-color)] transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 rounded-lg bg-[var(--primary-color)] text-[var(--primary-text-color)] hover:bg-opacity-90 transition"
              >
                Save
              </button>
              </div>
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-[var(--text-medium)] hover:text-[var(--text-dark)] transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FamilyMemberCard;