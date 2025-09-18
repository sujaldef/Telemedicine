import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { 
  IoArrowBack, 
  IoSearch, 
  IoFilter, 
  IoLocation, 
  IoTime, 
  IoPricetag,
  IoCheckmark,
  IoClose,
  IoCalendar,
  IoInformationCircle,
  IoHeart,
  IoWater
} from "react-icons/io5";
import { 
  FiClock, 
  FiMapPin, 
  FiUser, 
  FiStar,
  FiChevronDown,
  FiChevronUp,
  FiActivity
} from "react-icons/fi";

const LabRequestForm = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [bookedTest, setBookedTest] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [expandedTest, setExpandedTest] = useState(null);

  const navigate = useNavigate();
  const labTests = [
    {
      id: 1,
      testName: "Complete Blood Count (CBC)",
      category: "Blood Test",
      location: "At Home",
      availableDate: "Sept 15, 2025",
      availableSlots: ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"],
      price: 500,
      duration: "15 mins",
      rating: 4.8,
      reviews: 156,
      description: "Comprehensive blood test to check overall health and detect various disorders.",
      preparation: "Fasting required for 8-12 hours before the test",
      includes: ["Hemoglobin", "WBC Count", "RBC Count", "Platelet Count", "Hematocrit"],
      homeService: true,
      reportTime: "Same day",
      icon: <IoWater className="w-6 h-6" />,
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      id: 2,
      testName: "Chest X-Ray",
      category: "Imaging",
      location: "Clinic A",
      availableDate: "Sept 16, 2025",
      availableSlots: ["10:00 AM", "12:00 PM", "3:00 PM"],
      price: 800,
      duration: "30 mins",
      rating: 4.6,
      reviews: 89,
      description: "Digital chest X-ray to examine lungs, heart, and chest bones.",
      preparation: "No special preparation required. Remove jewelry and metal objects.",
      includes: ["Digital X-ray", "Radiologist consultation", "Digital report"],
      homeService: false,
      reportTime: "2 hours",
      icon: <FiActivity className="w-6 h-6" />,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      id: 3,
      testName: "MRI Brain Scan",
      category: "Imaging",
      location: "Hospital B",
      availableDate: "Sept 18, 2025",
      availableSlots: ["9:00 AM", "1:00 PM"],
      price: 5000,
      duration: "45 mins",
      rating: 4.9,
      reviews: 234,
      description: "High-resolution MRI scan of the brain to detect abnormalities.",
      preparation: "Remove all metal objects. Inform about any implants or claustrophobia.",
      includes: ["3D MRI imaging", "Specialist consultation", "CD with images"],
      homeService: false,
      reportTime: "24 hours",
      icon: <IoInformationCircle className="w-6 h-6" />,
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      id: 4,
      testName: "Lipid Profile",
      category: "Blood Test",
      location: "At Home",
      availableDate: "Sept 15, 2025",
      availableSlots: ["8:00 AM", "10:00 AM", "1:00 PM"],
      price: 600,
      duration: "10 mins",
      rating: 4.7,
      reviews: 92,
      description: "Blood test to check cholesterol and triglyceride levels.",
      preparation: "Fasting required for 9-12 hours before the test",
      includes: ["Total Cholesterol", "HDL", "LDL", "Triglycerides"],
      homeService: true,
      reportTime: "Same day",
      icon: <IoHeart className="w-6 h-6" />,
      color: "text-pink-500",
      bgColor: "bg-pink-50"
    },
    {
      id: 5,
      testName: "Thyroid Function Test",
      category: "Hormone Test",
      location: "Clinic A",
      availableDate: "Sept 17, 2025",
      availableSlots: ["9:00 AM", "11:30 AM", "2:30 PM", "5:00 PM"],
      price: 750,
      duration: "15 mins",
      rating: 4.8,
      reviews: 178,
      description: "Blood test to assess thyroid gland function and hormone levels.",
      preparation: "No fasting required. Take medications as usual unless instructed otherwise.",
      includes: ["TSH", "T3", "T4", "Free T4"],
      homeService: true,
      reportTime: "Next day",
      icon: <FiUser className="w-6 h-6" />,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      id: 6,
      testName: "Ultrasound Abdomen",
      category: "Imaging",
      location: "Hospital B",
      availableDate: "Sept 19, 2025",
      availableSlots: ["10:00 AM", "2:00 PM", "4:00 PM"],
      price: 1200,
      duration: "30 mins",
      rating: 4.5,
      reviews: 67,
      description: "Ultrasound examination of abdominal organs including liver, kidneys, gallbladder.",
      preparation: "Fasting for 8 hours. Drink 3-4 glasses of water 1 hour before test.",
      includes: ["Abdominal scan", "Report with images", "Doctor consultation"],
      homeService: false,
      reportTime: "Same day",
      icon: <FiActivity className="w-6 h-6" />,
      color: "text-indigo-500",
      bgColor: "bg-indigo-50"
    }
  ];

  const categories = ["All", "Blood Test", "Imaging", "Hormone Test"];
  const locations = ["All", "At Home", "Clinic A", "Hospital B"];
  const priceRanges = ["All", "Under ₹1000", "₹1000-₹3000", "Above ₹3000"];

  const filteredTests = useMemo(() => {
    let filtered = labTests;

    // Search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(test =>
        test.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        test.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(test => test.category === selectedCategory);
    }

    // Location filter
    if (selectedLocation !== "All") {
      filtered = filtered.filter(test => test.location === selectedLocation);
    }

    // Price filter
    if (priceRange !== "All") {
      filtered = filtered.filter(test => {
        if (priceRange === "Under ₹1000") return test.price < 1000;
        if (priceRange === "₹1000-₹3000") return test.price >= 1000 && test.price <= 3000;
        if (priceRange === "Above ₹3000") return test.price > 3000;
        return true;
      });
    }

    return filtered.sort((a, b) => b.rating - a.rating);
  }, [searchQuery, selectedCategory, selectedLocation, priceRange]);

  const handleBookTest = (test, selectedSlot) => {
    setBookedTest({ ...test, selectedSlot });
  };

  const TestCard = ({ test }) => {
    const isExpanded = expandedTest === test.id;

    return (
      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden transition-all duration-300 hover:shadow-xl"
           style={{ borderColor: 'var(--border-color)' }}>
        
        {/* Card Header */}
        <div className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className={`p-3 rounded-xl ${test.bgColor}`}>
              <div className={test.color}>
                {test.icon}
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-xl font-bold" style={{ color: 'var(--text-dark)' }}>
                  {test.testName}
                </h3>
                {test.homeService && (
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                    Home Service
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-4 text-sm mb-3">
                <div className="flex items-center gap-1">
                  <FiStar className="fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{test.rating}</span>
                  <span style={{ color: 'var(--text-light)' }}>({test.reviews})</span>
                </div>
                
                <div className="flex items-center gap-1" style={{ color: 'var(--text-medium)' }}>
                  <FiClock />
                  <span>{test.duration}</span>
                </div>
                
                <div className="flex items-center gap-1" style={{ color: 'var(--text-medium)' }}>
                  <FiMapPin />
                  <span>{test.location}</span>
                </div>
              </div>
              
              <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-medium)' }}>
                {test.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold" style={{ color: 'var(--primary-color)' }}>
                    ₹{test.price}
                  </span>
                  <div className="text-xs" style={{ color: 'var(--text-light)' }}>
                    Report in {test.reportTime}
                  </div>
                </div>
                
                <button
                  onClick={() => setExpandedTest(isExpanded ? null : test.id)}
                  className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border transition-all"
                  style={{ 
                    borderColor: 'var(--primary-color)', 
                    color: 'var(--primary-color)' 
                  }}
                >
                  {isExpanded ? 'Less Info' : 'More Info'}
                  {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                </button>
              </div>
            </div>
          </div>

          {/* Available Slots */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <IoCalendar style={{ color: 'var(--primary-color)' }} />
              <span className="font-medium" style={{ color: 'var(--text-dark)' }}>
                Available on {test.availableDate}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {test.availableSlots.map((slot, index) => (
                <button
                  key={index}
                  onClick={() => handleBookTest(test, slot)}
                  className="px-4 py-2 rounded-lg border-2 font-medium transition-all hover:shadow-md"
                  style={{ 
                    borderColor: 'var(--primary-color)', 
                    color: 'var(--primary-color)',
                    backgroundColor: 'transparent'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'var(--primary-color)';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = 'var(--primary-color)';
                  }}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="border-t px-6 pb-6" style={{ borderColor: 'var(--border-color)' }}>
            <div className="grid md:grid-cols-2 gap-6 pt-6">
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2" 
                    style={{ color: 'var(--text-dark)' }}>
                  <IoInformationCircle style={{ color: 'var(--primary-color)' }} />
                  Test Includes
                </h4>
                <ul className="space-y-2">
                  {test.includes.map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <IoCheckmark className="text-green-500 flex-shrink-0" />
                      <span style={{ color: 'var(--text-medium)' }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2" 
                    style={{ color: 'var(--text-dark)' }}>
                  <IoTime style={{ color: 'var(--primary-color)' }} />
                  Preparation Required
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-medium)' }}>
                  {test.preparation}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ backgroundColor: 'var(--background-main)' }}>
      
      {/* Header */}
      <header className="p-4 flex items-center justify-between" style={{ backgroundColor: 'var(--primary-color)' }}>
        <div className="flex items-center gap-4">
          <button 
          onClick={() => navigate(-1)} 
          className="text-white text-2xl mr-4"
        >
          <IoArrowBack />
        </button>
          <h1 className="text-xl font-semibold text-white">Book Lab Tests</h1>
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="text-white p-2 rounded-lg border border-white/30 flex items-center gap-2"
        >
          <IoFilter />
          Filters
        </button>
      </header>

      <main className="flex-grow p-4">
        {/* Search Bar */}
        <div className="bg-white rounded-xl p-3 mb-4 flex items-center gap-3 shadow-sm border"
             style={{ borderColor: 'var(--border-color)' }}>
          <IoSearch className="h-5 w-5" style={{ color: 'var(--text-light)' }} />
          <input
            type="text"
            placeholder="Search lab tests, categories, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 outline-none text-sm"
            style={{ color: 'var(--text-dark)' }}
          />
        </div>

        {/* Filters Section */}
        {showFilters && (
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border space-y-4"
               style={{ borderColor: 'var(--border-color)' }}>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-dark)' }}>
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--border-color)',
                    backgroundColor: 'var(--background-main)'
                  }}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Location Filter */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-dark)' }}>
                  Location
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--border-color)',
                    backgroundColor: 'var(--background-main)'
                  }}
                >
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-dark)' }}>
                  Price Range
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2"
                  style={{ 
                    borderColor: 'var(--border-color)',
                    backgroundColor: 'var(--background-main)'
                  }}
                >
                  {priceRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-sm" style={{ color: 'var(--text-medium)' }}>
                {filteredTests.length} test{filteredTests.length !== 1 ? 's' : ''} found
              </span>
              
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                  setSelectedLocation('All');
                  setPriceRange('All');
                }}
                className="text-sm px-4 py-2 rounded-lg border"
                style={{ 
                  borderColor: 'var(--primary-color)', 
                  color: 'var(--primary-color)' 
                }}
              >
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold" style={{ color: 'var(--text-dark)' }}>
            Available Tests ({filteredTests.length})
          </h2>
          
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-medium)' }}>
            <span>Sorted by rating</span>
            <FiStar className="fill-yellow-400 text-yellow-400" />
          </div>
        </div>

        {/* Lab Test Cards */}
        <div className="space-y-6">
          {filteredTests.length === 0 ? (
            <div className="text-center py-12">
              <IoSearch className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--text-light)' }} />
              <p style={{ color: 'var(--text-light)' }}>
                No tests found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          ) : (
            filteredTests.map((test) => (
              <TestCard key={test.id} test={test} />
            ))
          )}
        </div>
      </main>

      {/* Booking Confirmation Modal */}
      {bookedTest && (
        <div className="fixed inset-0 bg-blur bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <IoCheckmark className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold" style={{ color: 'var(--text-dark)' }}>
                      Booking Confirmed!
                    </h2>
                  </div>
                </div>
                
                <button
                  onClick={() => setBookedTest(null)}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <IoClose className="w-5 h-5" style={{ color: 'var(--text-dark)' }} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--background-main)' }}>
                  <h3 className="font-semibold mb-2" style={{ color: 'var(--text-dark)' }}>
                    Test Details
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--text-light)' }}>Test:</span>
                      <span className="font-medium" style={{ color: 'var(--text-dark)' }}>
                        {bookedTest.testName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--text-light)' }}>Date:</span>
                      <span className="font-medium" style={{ color: 'var(--text-dark)' }}>
                        {bookedTest.availableDate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--text-light)' }}>Time:</span>
                      <span className="font-medium" style={{ color: 'var(--text-dark)' }}>
                        {bookedTest.selectedSlot}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--text-light)' }}>Location:</span>
                      <span className="font-medium" style={{ color: 'var(--text-dark)' }}>
                        {bookedTest.location}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--text-light)' }}>Amount:</span>
                      <span className="font-bold" style={{ color: 'var(--primary-color)' }}>
                        ₹{bookedTest.price}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Booking ID:</strong> LAB{bookedTest.id}${Date.now().toString().slice(-6)}
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    You will receive a confirmation SMS shortly with further instructions.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setBookedTest(null)}
                  className="flex-1 text-white py-3 rounded-xl font-medium transition-all"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LabRequestForm;