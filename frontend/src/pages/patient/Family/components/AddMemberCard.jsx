import { useState } from "react";
import { IoAddCircleOutline, IoClose } from "react-icons/io5";

const AddMemberCard = ({ onAddMember }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    relation: "",
    dob: "",
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData({ name: "", relation: "", dob: "", image: null });
    setImagePreview(null);
    setError("");
  };

  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "dob") {
      const age = calculateAge(value);
      setFormData((prev) => ({ ...prev, age: age >= 0 ? age : "" }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        setError("Please upload a JPEG or PNG image.");
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setError("Image size must be less than 2MB.");
        return;
      }
      setFormData((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.relation || !formData.dob || !formData.image) {
      setError("All fields are required.");
      return;
    }
    const age = calculateAge(formData.dob);
    if (age < 0 || age > 150) {
      setError("Invalid date of birth.");
      return;
    }
    onAddMember({ ...formData, age });
    handleCloseModal();
  };

  return (
    <>
      <button
        onClick={handleOpenModal}
        className="flex items-center justify-center gap-3 bg-[var(--primary-color)] text-[var(--primary-text-color)] font-semibold py-3 px-4 rounded-xl hover:opacity-90 hover:shadow-md transition-all shadow-md"
      >
        <IoAddCircleOutline className="h-6 w-6" />
        <span className="text-lg">Add Family Member</span>
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 p-4 flex items-center justify-center z-50 animate-in fade-in duration-300">
          <div className="absolute inset-0 backdrop-blur-md bg-black/60"></div>
          <div className="bg-white brounded-2xl rounded-2xl  w-full max-w-lg relative z-60 shadow-lg transform transition-all duration-300 ease-in-out">
            {/* Modal Header */}
            <div
              className="p-4 flex items-center justify-between rounded-t-2xl"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              <h2 className="text-xl font-semibold text-white">Add New Family Member</h2>
              <button
                onClick={handleCloseModal}
                className="text-white hover:text-gray-200 transition"
              >
                <IoClose className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 gap-4">
                <label className="block">
                  <span className="text-[var(--text-medium)] mb-1 font-medium">Name</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                    style={{ borderColor: "var(--border-color)" }}
                    placeholder="Enter full name"
                  />
                </label>
                <label className="block">
                  <span className="text-[var(--text-medium)] mb-1 font-medium">Relation</span>
                  <select
                    name="relation"
                    value={formData.relation}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <option value="">Select relation</option>
                    <option value="Parent">Parent</option>
                    <option value="Spouse">Spouse</option>
                    <option value="Child">Child</option>
                    <option value="Sibling">Sibling</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-[var(--text-medium)] mb-1 font-medium">Date of Birth</span>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    max={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                    style={{ borderColor: "var(--border-color)" }}
                  />
                </label>
                <label className="block">
                  <span className="text-[var(--text-medium)] mb-1 font-medium">Profile Image</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleImageChange}
                    className="w-full px-4 py-2 border rounded-lg bg-white text-[var(--text-medium)]"
                    style={{ borderColor: "var(--border-color)" }}
                  />
                  {imagePreview && (
                    <div className="mt-3 flex justify-center">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-24 h-24 object-cover rounded-full border border-[var(--border-color)]"
                      />
                    </div>
                  )}
                </label>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={handleCloseModal}
                  className="px-6 py-2 rounded-lg border text-[var(--text-dark)] hover:bg-[var(--border-color)] transition"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2 rounded-lg bg-[var(--primary-color)] text-[var(--primary-text-color)] hover:opacity-90 hover:shadow-md transition"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddMemberCard;