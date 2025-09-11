import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaTrain,
  FaSearch,
  FaClock,
  FaMapMarkerAlt,
  FaUsers,
  FaShieldAlt,
  FaTicketAlt,
  FaRoute,
  FaStar,
} from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";

const Home = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    source: "",
    destination: "",
    date: "",
  });
  const [stations, setStations] = useState([]);
  const [popularRoutes, setPopularRoutes] = useState([]);

  useEffect(() => {
    fetchStations();
    fetchPopularRoutes();
  }, []);

  const fetchStations = async () => {
    try {
      const response = await axios.get("/api/trains/stations/all");
      setStations(response.data.data);
    } catch (error) {
      console.error("Error fetching stations:", error);
    }
  };

  const fetchPopularRoutes = async () => {
    try {
      const response = await axios.get("/api/trains/popular-routes");
      setPopularRoutes(response.data.data);
    } catch (error) {
      console.error("Error fetching popular routes:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchData.source || !searchData.destination || !searchData.date) {
      toast.error("Please fill in all fields");
      return;
    }

    const params = new URLSearchParams({
      source: searchData.source,
      destination: searchData.destination,
      date: searchData.date,
    });
    navigate(`/search?${params.toString()}`);
  };

  const handleQuickRoute = (source, destination) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split("T")[0];
    const params = new URLSearchParams({ source, destination, date: dateStr });
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 via-primary-700/90 to-primary-800/90"></div>
        <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <FaTrain className="h-20 w-20 text-white animate-float" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent-500 rounded-full animate-pulse"></div>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 font-display animate-fade-in">
              Book Your Train Tickets
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-primary-100 animate-slide-up">
              Fast, secure, and reliable railway reservation system
            </p>
            <div className="max-w-5xl mx-auto animate-bounce-in">
              <form
                onSubmit={handleSearch}
                className="card-gradient p-8 shadow-large"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="form-group">
                    <label className="form-label text-white">
                      <FaMapMarkerAlt className="inline mr-2" />
                      From Station
                    </label>
                    <select
                      value={searchData.source}
                      onChange={(e) =>
                        setSearchData({ ...searchData, source: e.target.value })
                      }
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl 
                                 focus:outline-none focus:ring-4 focus:ring-primary-500/30 
                                 focus:border-primary-500 transition-all duration-300 
                                 bg-white text-neutral-900 cursor-pointer"
                      required
                    >
                      <option value="">Select Source</option>
                      {stations.map((station) => (
                        <option key={station._id} value={station.name}>
                          {station.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label text-white">
                      <FaMapMarkerAlt className="inline mr-2" />
                      To Station
                    </label>
                    <select
                      value={searchData.destination}
                      onChange={(e) =>
                        setSearchData({
                          ...searchData,
                          destination: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl 
                                 focus:outline-none focus:ring-4 focus:ring-primary-500/30 
                                 focus:border-primary-500 transition-all duration-300 
                                 bg-white text-neutral-900 cursor-pointer"
                      required
                    >
                      <option value="">Select Destination</option>
                      {stations.map((station) => (
                        <option key={station._id} value={station.name}>
                          {station.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label text-white">
                      <FaClock className="inline mr-2" />
                      Date of Journey
                    </label>
                    <input
                      type="date"
                      value={searchData.date}
                      onChange={(e) =>
                        setSearchData({ ...searchData, date: e.target.value })
                      }
                      className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl 
                                 focus:outline-none focus:ring-4 focus:ring-primary-500/30 
                                 focus:border-primary-500 transition-all duration-300 
                                 bg-white text-neutral-900"
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </div>
                  <div className="form-group flex items-end">
                    <button type="submit" className="btn-accent w-full">
                      <FaSearch className="inline mr-2" />
                      Search Trains
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
