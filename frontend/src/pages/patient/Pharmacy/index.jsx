import { useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiArrowLeft } from "react-icons/fi";
import { Pill } from "lucide-react";
import SortingBar from "./components/SortingBar";
import { VendorCard, ReservationModal } from "./components/VendorCard";

const Pharmacy = () => {
  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState("priceLow");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);

  const vendors = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      vendor: "Local Pharmacy A",
      price: 50,
      isFreeForPoor: true,
      distance: 2,
      locationLink: "https://maps.google.com/?q=12.9716,77.5946",
      stock: 100,
      available: true,
    },
    {
      id: 2,
      name: "Paracetamol 500mg",
      vendor: "City Meds",
      price: 40,
      isFreeForPoor: false,
      distance: 5,
      locationLink: "https://maps.google.com/?q=12.9352,77.6245",
      stock: 75,
      available: true,
    },
    {
      id: 3,
      name: "Paracetamol 500mg",
      vendor: "Village Health Center",
      price: 0,
      isFreeForPoor: true,
      distance: 1,
      locationLink: "https://maps.google.com/?q=12.9123,77.6100",
      stock: 50,
      available: true,
    },
    {
      id: 4,
      name: "Ibuprofen 400mg",
      vendor: "Local Pharmacy A",
      price: 60,
      isFreeForPoor: false,
      distance: 2,
      locationLink: "https://maps.google.com/?q=12.9716,77.5946",
      stock: 0,
      available: false,
    },
    {
      id: 5,
      name: "Amoxicillin 250mg",
      vendor: "HealthCare Pharmacy",
      price: 120,
      isFreeForPoor: false,
      distance: 3,
      locationLink: "https://maps.google.com/?q=12.9500,77.6000",
      stock: 30,
      available: true,
    },
    {
      id: 6,
      name: "Cetirizine 10mg",
      vendor: "City Meds",
      price: 30,
      isFreeForPoor: true,
      distance: 5,
      locationLink: "https://maps.google.com/?q=12.9352,77.6245",
      stock: 80,
      available: true,
    },
  ];

  const commonMedicines = [
    "Paracetamol 500mg",
    "Ibuprofen 400mg",
    "Amoxicillin 250mg",
    "Cetirizine 10mg",
    "Metformin 500mg",
    "Aspirin 75mg",
  ];

  // Group vendors by medicine name
  const groupedVendors = vendors.reduce((acc, vendor) => {
    if (!acc[vendor.name]) {
      acc[vendor.name] = [];
    }
    acc[vendor.name].push(vendor);
    return acc;
  }, {});

  // Filter and sort grouped vendors
  const filteredMedicines = Object.keys(groupedVendors)
    .filter(
      (medicine) =>
        medicine.toLowerCase().includes(search.toLowerCase()) ||
        groupedVendors[medicine].some((v) =>
          v.vendor.toLowerCase().includes(search.toLowerCase())
        )
    )
    .sort((a, b) => {
      const vendorsA = groupedVendors[a];
      const vendorsB = groupedVendors[b];
      if (sortOption === "priceLow") {
        return Math.min(...vendorsA.map((v) => v.price)) - Math.min(...vendorsB.map((v) => v.price));
      }
      if (sortOption === "priceHigh") {
        return Math.max(...vendorsB.map((v) => v.price)) - Math.max(...vendorsA.map((v) => v.price));
      }
      if (sortOption === "distance") {
        return Math.min(...vendorsA.map((v) => v.distance)) - Math.min(...vendorsB.map((v) => v.distance));
      }
      return 0;
    });

  const handleQuickSearch = (medicine) => {
    setSearch(medicine);
  };

  const handleReserveClick = (vendorData) => {
    setSelectedVendor(vendorData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVendor(null);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-[var(--primary-color)] px-4 py-4 flex items-center gap-3">
        <Link to="/patient/dashboard" className="text-white text-2xl">
          <FiArrowLeft />
        </Link>
        <h1 className="text-xl font-semibold text-white">Pharmacy</h1>
      </div>

      <div className="p-4">
        <div className="mb-6 flex items-center bg-[var(--background-card)]  rounded-xl p-2 ">
          <FiSearch className="text-gray-400 mr-2 text-xl" />
          <input
            type="text"
            placeholder="Search medicine or vendor"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-[var(--text-dark)] placeholder-[var(--text-light)] bg-transparent px-4 py-3 rounded-lg"
          />
        </div>

        {!search && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-[var(--text-dark)] mb-4">
              Common Medicines
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {commonMedicines.map((medicine) => (
                <button
                  key={medicine}
                  onClick={() => handleQuickSearch(medicine)}
                  className="bg-[var(--background-card)] hover:bg-[var(--primary-color)] hover:text-white text-[var(--text-dark)] p-3 rounded-xl text-sm font-medium transition-all flex items-center gap-2"
                >
                  <Pill className="w-4 h-4" />
                  {medicine}
                </button>
              ))}
            </div>
          </div>
        )}

        {search && (
          <>
            <SortingBar sortOption={sortOption} setSortOption={setSortOption} />
            <div className="space-y-4">
              {filteredMedicines.length > 0 ? (
                filteredMedicines.map((medicine) => (
                  <div key={medicine} className="bg-[var(--background-card)] rounded-xl shadow-md p-4 ">
                    <h3 className="text-lg font-semibold text-[var(--primary-color)] mb-2">{medicine}</h3>
                    {groupedVendors[medicine].map((v) => (
                      <VendorCard
                        key={v.id}
                        medicine={v.name}
                        vendor={v.vendor}
                        price={v.price}
                        isFreeForPoor={v.isFreeForPoor}
                        distance={v.distance}
                        locationLink={v.locationLink}
                        stock={v.stock}
                        available={v.available}
                        onReserve={() => handleReserveClick(v)}
                      />
                    ))}
                  </div>
                ))
              ) : (
                <p className="text-[var(--text-light)] text-center mt-10">
                  No medicines found
                </p>
              )}
            </div>
          </>
        )}

        <ReservationModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          vendorData={selectedVendor}
        />
      </div>
    </div>
  );
};

export default Pharmacy;