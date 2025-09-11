import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FaTrain, FaSearch, FaClock, FaMapMarkerAlt, FaUsers, FaFilter, FaTimes, FaCalendarAlt } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const TrainSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stations, setStations] = useState([]);
  const [filteredStations, setFilteredStations] = useState([]);
  const [showSourceSuggestions, setShowSourceSuggestions] = useState(false);
  const [showDestSuggestions, setShowDestSuggestions] = useState(false);
  const [filters, setFilters] = useState({
    source: searchParams.get('source') || '',
    destination: searchParams.get('destination') || '',
    date: searchParams.get('date') || '',
    class: '',
    priceRange: ''
  });
  const [searchInputs, setSearchInputs] = useState({
    source: searchParams.get('source') || '',
    destination: searchParams.get('destination') || ''
  });

  const sourceRef = useRef(null);
  const destRef = useRef(null);

  useEffect(() => {
    fetchStations();
    if (filters.source || filters.destination || filters.date) {
      searchTrains();
    }
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sourceRef.current && !sourceRef.current.contains(event.target)) {
        setShowSourceSuggestions(false);
      }
      if (destRef.current && !destRef.current.contains(event.target)) {
        setShowDestSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchStations = async () => {
    try {
      const response = await axios.get('/api/trains/stations/all');
      setStations(response.data.data);
    } catch (error) {
      console.error('Error fetching stations:', error);
    }
  };

  const searchTrains = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.source) params.append('source', filters.source);
      if (filters.destination) params.append('destination', filters.destination);
      if (filters.date) params.append('date', filters.date);

      const response = await axios.get(`/api/trains?${params.toString()}`);
      setTrains(response.data.data);
      
      // Update URL params
      setSearchParams(params);
    } catch (error) {
      console.error('Error searching trains:', error);
      toast.error('Error searching trains');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchInputChange = (field, value) => {
    setSearchInputs(prev => ({
      ...prev,
      [field]: value
    }));
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
    // Filter stations based on input
    const filtered = stations.filter(station =>
      station.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredStations(filtered);

    // Show/hide suggestions
    if (field === 'source') {
      setShowSourceSuggestions(value.length > 0 && filtered.length > 0);
    } else if (field === 'destination') {
      setShowDestSuggestions(value.length > 0 && filtered.length > 0);
    }
  };

  const handleStationSelect = (field, station) => {
    setFilters(prev => ({
      ...prev,
      [field]: station
    }));
    setSearchInputs(prev => ({
      ...prev,
      [field]: station
    }));
    
    if (field === 'source') {
      setShowSourceSuggestions(false);
    } else if (field === 'destination') {
      setShowDestSuggestions(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!filters.source || !filters.destination || !filters.date) {
      toast.error('Please fill in all required fields');
      return;
    }
    searchTrains();
  };

  const clearFilters = () => {
    setFilters({
      source: '',
      destination: '',
      date: '',
      class: '',
      priceRange: ''
    });
    setSearchInputs({
      source: '',
      destination: ''
    });
    setTrains([]);
    setSearchParams({});
    setShowSourceSuggestions(false);
    setShowDestSuggestions(false);
  };

  const getSeatClassColor = (seatClass) => {
    const colors = {
      '1AC': 'bg-purple-100 text-purple-800 border-purple-200',
      '2AC': 'bg-blue-100 text-blue-800 border-blue-200',
      '3AC': 'bg-green-100 text-green-800 border-green-200',
      'Sleeper': 'bg-orange-100 text-orange-800 border-orange-200'
    };
    return colors[seatClass] || 'bg-neutral-100 text-neutral-800 border-neutral-200';
  };

  const getAvailabilityStatus = (availableSeats) => {
    if (availableSeats === 0) return { text: 'Waitlist', color: 'text-danger-600' };
    if (availableSeats <= 10) return { text: 'Few Seats', color: 'text-warning-600' };
    return { text: 'Available', color: 'text-success-600' };
  };

  const SearchInput = ({ field, label, placeholder, value, onChange, onSelect, showSuggestions, suggestions, inputRef }) => (
    <div className="relative" ref={inputRef}>
      <label className="form-label">
        <FaMapMarkerAlt className="inline mr-2 text-primary-500" />
        {label}
      </label>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(field, e.target.value)}
          placeholder={placeholder}
          className="input-field pr-10"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange(field, '');
              onSelect(field, '');
            }}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        )}
      </div>
      
      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white rounded-xl shadow-large border border-neutral-200 max-h-60 overflow-y-auto">
          {suggestions.map((station, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onSelect(field, station)}
              className="w-full px-4 py-3 text-left hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200 border-b border-neutral-100 last:border-b-0"
            >
              <div className="flex items-center">
                <FaMapMarkerAlt className="h-4 w-4 text-primary-500 mr-3" />
                <span className="font-medium">{station}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient font-display mb-2">Search Trains</h1>
          <p className="text-xl text-neutral-600">Find and book your perfect train journey</p>
        </div>

        {/* Search Form */}
        <div className="card-gradient mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* From Station */}
              <SearchInput
                field="source"
                label="From Station"
                placeholder="Search departure station..."
                value={searchInputs.source}
                onChange={handleSearchInputChange}
                onSelect={handleStationSelect}
                showSuggestions={showSourceSuggestions}
                suggestions={filteredStations}
                inputRef={sourceRef}
              />

              {/* To Station */}
              <SearchInput
                field="destination"
                label="To Station"
                placeholder="Search arrival station..."
                value={searchInputs.destination}
                onChange={handleSearchInputChange}
                onSelect={handleStationSelect}
                showSuggestions={showDestSuggestions}
                suggestions={filteredStations}
                inputRef={destRef}
              />

              {/* Journey Date */}
              <div className="form-group">
                <label className="form-label">
                  <FaCalendarAlt className="inline mr-2 text-primary-500" />
                  Journey Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={filters.date}
                  onChange={handleFilterChange}
                  className="input-field"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Search Button */}
              <div className="form-group flex items-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Searching...</span>
                    </>
                  ) : (
                    <>
                      <FaSearch className="h-5 w-5" />
                      <span>Search Trains</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Additional Filters */}
            <div className="border-t border-neutral-200 pt-6">
              <div className="flex items-center mb-4">
                <FaFilter className="mr-2 text-primary-500" />
                <span className="text-sm font-semibold text-neutral-700">Additional Filters</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="form-group">
                  <label className="form-label">Seat Class</label>
                  <select
                    name="class"
                    value={filters.class}
                    onChange={handleFilterChange}
                    className="input-field"
                  >
                    <option value="">All Classes</option>
                    <option value="1AC">1AC - First AC</option>
                    <option value="2AC">2AC - Second AC</option>
                    <option value="3AC">3AC - Third AC</option>
                    <option value="Sleeper">Sleeper Class</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Price Range</label>
                  <select
                    name="priceRange"
                    value={filters.priceRange}
                    onChange={handleFilterChange}
                    className="input-field"
                  >
                    <option value="">All Prices</option>
                    <option value="0-1000">Under ₹1000</option>
                    <option value="1000-2000">₹1000 - ₹2000</option>
                    <option value="2000-5000">₹2000 - ₹5000</option>
                    <option value="5000+">Above ₹5000</option>
                  </select>
                </div>

                <div className="form-group flex items-end">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="btn-secondary w-full"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-lg text-neutral-600">Searching for trains...</p>
              <p className="text-sm text-neutral-500 mt-2">Please wait while we find the best options for you</p>
            </div>
          ) : trains.length > 0 ? (
            <>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-neutral-900">
                  Found {trains.length} train(s)
                </h2>
                <div className="text-sm text-neutral-600">
                  Showing results for {filters.source} → {filters.destination}
                </div>
              </div>

              <div className="space-y-6">
                {trains.map((train) => (
                  <div key={train._id} className="card-hover group">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      {/* Train Info */}
                      <div className="flex-1">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                            <FaTrain className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-neutral-900">
                              {train.trainName}
                            </h3>
                            <p className="text-sm text-neutral-600">Train #{train.trainNumber}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center mr-3">
                              <FaMapMarkerAlt className="h-5 w-5 text-success-600" />
                            </div>
                            <div>
                              <p className="text-sm text-neutral-600">From</p>
                              <p className="font-semibold text-neutral-900">{train.source}</p>
                            </div>
                          </div>

                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center mr-3">
                              <FaMapMarkerAlt className="h-5 w-5 text-accent-600" />
                            </div>
                            <div>
                              <p className="text-sm text-neutral-600">To</p>
                              <p className="font-semibold text-neutral-900">{train.destination}</p>
                            </div>
                          </div>

                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                              <FaClock className="h-5 w-5 text-primary-600" />
                            </div>
                            <div>
                              <p className="text-sm text-neutral-600">Duration</p>
                              <p className="font-semibold text-neutral-900">{train.duration}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6 text-sm text-neutral-600">
                          <div className="flex items-center">
                            <FaClock className="h-4 w-4 mr-2" />
                            <span>Departure: {train.departureTime}</span>
                          </div>
                          <div className="flex items-center">
                            <FaClock className="h-4 w-4 mr-2" />
                            <span>Arrival: {train.arrivalTime}</span>
                          </div>
                          <div className="flex items-center">
                            <FaUsers className="h-4 w-4 mr-2" />
                            <span>Days: {train.daysOfOperation.join(', ')}</span>
                          </div>
                        </div>
                      </div>

                      {/* Seat Availability */}
                      <div className="mt-6 lg:mt-0 lg:ml-8">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                          {train.seats.map((seat) => {
                            const availability = getAvailabilityStatus(seat.availableSeats);
                            return (
                              <div key={seat.class} className="text-center p-3 border-2 border-neutral-200 rounded-xl hover:border-primary-300 transition-colors duration-200">
                                <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getSeatClassColor(seat.class)}`}>
                                  {seat.class}
                                </div>
                                <p className="text-lg font-bold text-neutral-900 mt-2">₹{seat.fare}</p>
                                <p className={`text-sm font-semibold ${availability.color}`}>
                                  {availability.text}
                                </p>
                                <p className="text-xs text-neutral-500 mt-1">
                                  {seat.availableSeats} seats left
                                </p>
                              </div>
                            );
                          })}
                        </div>

                        <div className="mt-6">
                          <Link
                            to={`/trains/${train._id}`}
                            className="btn-primary w-full text-center group-hover:shadow-glow transition-all duration-300"
                          >
                            View Details & Book
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : filters.source && filters.destination && filters.date ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaTrain className="h-10 w-10 text-neutral-400" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">No trains found</h3>
              <p className="text-neutral-600 mb-6 max-w-md mx-auto">
                We couldn't find any trains matching your search criteria. Try adjusting your filters or check back later for more options.
              </p>
              <button
                onClick={clearFilters}
                className="btn-outline"
              >
                Clear Search
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default TrainSearch; 