import React, { useState, useRef, useEffect } from 'react';
import { carsData, airportsData } from '../data/index.js';

/**
 * Reusable Calendar & Time Picker Modal
 */
const CalendarPopup = ({ selectedDay, onSelectDay, selectedTime, onSelectTime, onClose }) => {
  const [monthName, setMonthName] = useState('September 2026');

  const timeSlots = [
    '07:00 AM', '07:30 AM', '08:00 AM', '08:30 AM',
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
    '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM',
    '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM',
    '09:00 PM', '09:30 PM', '10:00 PM', '10:30 PM'
  ];

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const prevMonthDays = [30, 31];
  const nextMonthDays = [1, 2, 3];

  return (
    <div
      className="absolute top-full left-0 mt-2 bg-white dark:bg-[#16213a] border border-gray-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 p-4 w-[330px] sm:w-[360px] flex gap-3 animate-popup-enter"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Calendar Grid Side */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100 dark:border-slate-700/80">
          <span className="font-bold text-sm text-gray-800 dark:text-white">{monthName}</span>
          <button
            type="button"
            onClick={() => setMonthName(monthName === 'September 2026' ? 'October 2026' : 'September 2026')}
            className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded text-gray-600 dark:text-slate-300 font-bold transition"
            aria-label="Next Month"
          >
            &gt;
          </button>
        </div>

        {/* Weekday Labels */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-400 dark:text-slate-400 font-semibold mb-2">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
          {prevMonthDays.map((d) => (
            <div key={`prev-${d}`} className="w-7 h-7 flex items-center justify-center text-gray-300 dark:text-slate-600">
              {d}
            </div>
          ))}

          {daysInMonth.map((day) => {
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => onSelectDay(day)}
                className={`w-7 h-7 rounded-md flex items-center justify-center transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#0e52ff] text-white font-bold shadow'
                    : 'text-gray-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-[#0e52ff]/30'
                }`}
              >
                {day}
              </button>
            );
          })}

          {nextMonthDays.map((d) => (
            <div key={`next-${d}`} className="w-7 h-7 flex items-center justify-center text-gray-300 dark:text-slate-600">
              {d}
            </div>
          ))}
        </div>
      </div>

      {/* Time Column with Scrollbar */}
      <div className="w-24 border-l border-gray-100 dark:border-slate-700/80 pl-3">
        <div className="font-bold text-xs text-gray-800 dark:text-white mb-2">Time</div>
        <div className="max-h-48 overflow-y-auto space-y-1 pr-1 text-xs">
          {timeSlots.map((time) => {
            const isTimeSelected = selectedTime === time;
            return (
              <button
                key={time}
                type="button"
                onClick={() => {
                  onSelectTime(time);
                  onClose();
                }}
                className={`w-full text-left py-1 px-1.5 rounded transition-all duration-150 ${
                  isTimeSelected
                    ? 'bg-[#0e52ff] text-white font-bold'
                    : 'text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700/80'
                }`}
              >
                {time}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Shared Car Dropdown Selector used in both Car Rental and Airport Rental tabs
 */
const CarSelectorField = ({
  dropdownRef,
  selectedCar,
  isDropdownOpen,
  onToggle,
  onSelectCar,
}) => (
  <div className="relative lg:border-r lg:border-[#f0f0f0] dark:lg:border-slate-700/70 lg:pr-6" ref={dropdownRef}>
    <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
      <img src="/assets/icon/fi_9610434.svg" alt="Car Icon" className="w-4 h-4 object-contain dark:invert dark:opacity-90" />
      <span>Choose a Car <span className="text-red-500">*</span></span>
    </label>

    <div
      onClick={onToggle}
      className="flex items-center justify-between py-1 px-2 -mx-2 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors select-none min-h-[44px]"
    >
      {selectedCar ? (
        <div className="flex items-center gap-3 overflow-hidden">
          <img src={selectedCar.image} alt={selectedCar.name} className="h-6 w-10 object-contain" />
          <div>
            <p className="text-sm font-semibold text-gray-800 dark:text-white leading-tight">{selectedCar.name}</p>
            <p className="text-xs text-gray-400 dark:text-slate-400">{selectedCar.seat}</p>
          </div>
        </div>
      ) : (
        <span className="text-sm sm:text-base font-normal text-gray-400 dark:text-slate-400">Select Car Type</span>
      )}
      <svg
        className={`w-5 h-5 text-gray-500 dark:text-slate-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>

    {isDropdownOpen && (
      <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#16213a] border border-gray-200 dark:border-slate-700 rounded-xl shadow-2xl z-50 max-h-64 overflow-y-auto animate-popup-enter">
        {carsData.map((car) => (
          <div
            key={car.id}
            onClick={() => onSelectCar(car)}
            className="flex items-center justify-between p-3 hover:bg-blue-50 dark:hover:bg-[#0e52ff]/20 cursor-pointer border-b border-gray-100 dark:border-slate-700/60 last:border-b-0 transition-colors"
          >
            <div className="flex items-center gap-3">
              <img src={car.image} alt={car.name} className="h-7 w-12 object-contain" />
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{car.name}</p>
                <p className="text-xs text-gray-500 dark:text-slate-400">{car.seat}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

/**
 * Shared Trip Option Radio Pill
 */
const RadioOptionPill = ({ label, selected, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl cursor-pointer transition-all duration-300 select-none ${
      selected
        ? 'bg-[#f0f3ff] text-[#0e52ff] dark:bg-[#0e52ff]/20 dark:text-[#60a5fa] shadow-sm'
        : 'text-[#121212] dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800/70'
    }`}
  >
    <div
      className={`w-4 h-4 rounded-full flex items-center justify-center border-2 transition-colors ${
        selected
          ? 'border-[#0e52ff] dark:border-[#60a5fa]'
          : 'border-gray-300 dark:border-slate-600 bg-gray-200 dark:bg-slate-800'
      }`}
    >
      {selected && <div className="w-2 h-2 rounded-full bg-[#0e52ff] dark:bg-[#60a5fa]" />}
    </div>
    <span className="text-sm sm:text-[15px] font-bold">{label}</span>
  </button>
);

/**
 * BookingWidget Component
 *
 * Interactive booking widget supporting Car Rental & Airport Rental modes,
 * trip types (One Way, Round Way, Hourly), custom calendar/time popups, and dark/light theming.
 */
const BookingWidget = () => {
  const [activeTab, setActiveTab] = useState('car');
  const [tripType, setTripType] = useState('One Way');
  const [airportTripType, setAirportTripType] = useState('From Airport');
  const [selectedCar, setSelectedCar] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [hours, setHours] = useState(3);

  const [pickupDay, setPickupDay] = useState(11);
  const [pickupTime, setPickupTime] = useState('07:30 AM');
  const [pickupDateStr, setPickupDateStr] = useState('09/11/2026 07:30 AM');
  const [isPickupPickerOpen, setIsPickupPickerOpen] = useState(false);

  const [returnDay, setReturnDay] = useState(23);
  const [returnTime, setReturnTime] = useState('08:00 PM');
  const [returnDateStr, setReturnDateStr] = useState('MM/DD/YYYY 00:00 PM');
  const [isReturnPickerOpen, setIsReturnPickerOpen] = useState(false);

  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [selectedAirport, setSelectedAirport] = useState(airportsData[0].value);

  const dropdownRef = useRef(null);
  const pickupPickerRef = useRef(null);
  const returnPickerRef = useRef(null);

  const handleSelectPickupDay = (day) => {
    setPickupDay(day);
    const dayFmt = day < 10 ? `0${day}` : day;
    setPickupDateStr(`09/${dayFmt}/2026 ${pickupTime}`);
  };

  const handleSelectPickupTime = (time) => {
    setPickupTime(time);
    const dayFmt = pickupDay < 10 ? `0${pickupDay}` : pickupDay;
    setPickupDateStr(`09/${dayFmt}/2026 ${time}`);
  };

  const handleSelectReturnDay = (day) => {
    setReturnDay(day);
    const dayFmt = day < 10 ? `0${day}` : day;
    setReturnDateStr(`09/${dayFmt}/2026 ${returnTime}`);
  };

  const handleSelectReturnTime = (time) => {
    setReturnTime(time);
    const dayFmt = returnDay < 10 ? `0${returnDay}` : returnDay;
    setReturnDateStr(`09/${dayFmt}/2026 ${time}`);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (pickupPickerRef.current && !pickupPickerRef.current.contains(event.target)) {
        setIsPickupPickerOpen(false);
      }
      if (returnPickerRef.current && !returnPickerRef.current.contains(event.target)) {
        setIsReturnPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const decreaseHours = () => {
    if (hours > 2) setHours(hours - 1);
  };

  const increaseHours = () => {
    if (hours < 12) setHours(hours + 1);
  };

  return (
    <div className="relative z-30 -mb-28 lg:-mb-32 max-w-7xl mx-auto px-4" data-aos="fade-up" data-aos-delay="100">
      <div className="filter drop-shadow-[0_18px_40px_rgba(15,38,71,0.09)] dark:drop-shadow-[0_24px_55px_rgba(0,0,0,0.65)] transition-all duration-300">
        {/* ─── Top Tabs Container ─── */}
        <div className="inline-flex bg-white dark:bg-[#111a2e] border-t border-x border-gray-100 dark:border-slate-800 rounded-t-2xl px-3 pt-3 pb-2 gap-2 relative z-10 transition-colors duration-300">
          <button
            type="button"
            onClick={() => setActiveTab('car')}
            className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 ${
              activeTab === 'car'
                ? 'bg-[#121212] dark:bg-[#0e52ff] text-white shadow-sm'
                : 'bg-transparent text-[#121212] dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800/80'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16a2 2 0 100-4 2 2 0 000 4zM16 16a2 2 0 100-4 2 2 0 000 4z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 13l2-5a2 2 0 012-1h10a2 2 0 012 1l2 5M3 13h18M3 13v4a2 2 0 002 2h1M21 13v4a2 2 0 01-2 2h-1" />
            </svg>
            <span>Car Rental</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('airport')}
            className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 ${
              activeTab === 'airport'
                ? 'bg-[#121212] dark:bg-[#0e52ff] text-white shadow-sm'
                : 'bg-transparent text-[#121212] dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800/80'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <span>Airport Rental</span>
          </button>
        </div>

        {/* ─── Main Form Card ─── */}
        <div className="bg-white dark:bg-[#111a2e] border border-gray-100 dark:border-slate-800 rounded-b-2xl rounded-tr-2xl p-6 sm:p-8 lg:p-10 relative z-20 transition-all duration-300">
          {activeTab === 'car' ? (
            <div key="car-tab" className="animate-panel-enter">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
                <CarSelectorField
                  dropdownRef={dropdownRef}
                  selectedCar={selectedCar}
                  isDropdownOpen={isDropdownOpen}
                  onToggle={() => setIsDropdownOpen(!isDropdownOpen)}
                  onSelectCar={(car) => {
                    setSelectedCar(car);
                    setIsDropdownOpen(false);
                  }}
                />

                {/* Field 2: Pickup Location */}
                <div className="lg:border-r lg:border-[#f0f0f0] dark:lg:border-slate-700/70 lg:pr-6">
                  <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
                    <span className="w-3 h-3 rounded-full bg-[#fdd300] inline-block shadow-sm" />
                    <span>Pickup Location <span className="text-red-500">*</span></span>
                  </label>
                  <div className="py-1 min-h-[44px] flex items-center">
                    <input
                      type="text"
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      placeholder="Enter Pickup Location"
                      className="w-full text-sm sm:text-base font-medium text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 outline-none bg-transparent"
                    />
                  </div>
                </div>

                {/* Field 3: Drop-off Location (hidden in Hourly mode) */}
                {tripType !== 'Hourly' && (
                  <div className="lg:border-r lg:border-[#f0f0f0] dark:lg:border-slate-700/70 lg:pr-6 animate-panel-enter">
                    <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
                      <span className="w-3 h-3 rounded-full bg-[#0e52ff] dark:bg-[#3b82f6] inline-block shadow-sm" />
                      <span>Drop-off Location <span className="text-red-500">*</span></span>
                    </label>
                    <div className="py-1 min-h-[44px] flex items-center">
                      <input
                        type="text"
                        value={dropoffLocation}
                        onChange={(e) => setDropoffLocation(e.target.value)}
                        placeholder="Enter Drop-off Location"
                        className="w-full text-sm sm:text-base font-medium text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 outline-none bg-transparent"
                      />
                    </div>
                  </div>
                )}

                {/* Field 4 / 3: Pickup Date & Time */}
                <div
                  className={`relative ${tripType === 'Hourly' ? 'lg:border-r lg:border-[#f0f0f0] dark:lg:border-slate-700/70 lg:pr-6' : ''}`}
                  ref={pickupPickerRef}
                >
                  <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
                    <img src="/assets/icon/fi_12516022.svg" alt="Calendar Icon" className="w-4 h-4 object-contain dark:invert dark:opacity-90" />
                    <span>Pickup Date & Time <span className="text-red-500">*</span></span>
                  </label>

                  <div
                    onClick={() => {
                      setIsPickupPickerOpen(!isPickupPickerOpen);
                      setIsReturnPickerOpen(false);
                    }}
                    className={`min-h-[44px] px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center ${
                      isPickupPickerOpen
                        ? 'border border-[#3b82f6] shadow-[0_0_0_3px_rgba(59,130,246,0.18)] bg-white dark:bg-[#0d1526]'
                        : 'hover:bg-gray-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <input
                      type="text"
                      readOnly
                      value={pickupDateStr}
                      placeholder="MM/DD/YYYY 00:00 PM"
                      className="w-full text-sm sm:text-base font-medium text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 outline-none bg-transparent cursor-pointer"
                    />
                  </div>

                  {isPickupPickerOpen && (
                    <CalendarPopup
                      selectedDay={pickupDay}
                      onSelectDay={handleSelectPickupDay}
                      selectedTime={pickupTime}
                      onSelectTime={handleSelectPickupTime}
                      onClose={() => setIsPickupPickerOpen(false)}
                    />
                  )}
                </div>

                {/* Field 4 in Hourly Mode: Select Hours Stepper */}
                {tripType === 'Hourly' && (
                  <div className="animate-panel-enter">
                    <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
                      <img src="/assets/icon/clock1.png" alt="Clock Icon" className="w-4 h-4 object-contain dark:invert dark:opacity-90" />
                      <span>Select Hours <span className="text-red-500">*</span></span>
                    </label>

                    <div className="border border-gray-200 dark:border-slate-700 rounded-lg p-1.5 flex items-center justify-between h-[42px] max-w-[280px] bg-white dark:bg-[#0d1526]">
                      <button
                        type="button"
                        onClick={decreaseHours}
                        className="w-7 h-7 rounded border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 font-bold flex items-center justify-center transition active:scale-95"
                      >
                        -
                      </button>
                      <span className="text-sm font-semibold text-gray-800 dark:text-white select-none">
                        {hours} hours
                      </span>
                      <button
                        type="button"
                        onClick={increaseHours}
                        className="w-7 h-7 rounded border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 font-bold flex items-center justify-center transition active:scale-95"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-[11px] text-red-500 dark:text-red-400 mt-2 font-medium">
                      Minimum 2 hours is required for an hourly trip.
                    </p>
                  </div>
                )}
              </div>

              {/* Return Date & Time field (Active when Round Way is selected) */}
              {tripType === 'Round Way' && (
                <div
                  className="mt-6 pt-6 border-t border-gray-100 dark:border-slate-700/70 max-w-sm relative animate-panel-enter"
                  ref={returnPickerRef}
                >
                  <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
                    <img src="/assets/icon/fi_12516022.svg" alt="Calendar Icon" className="w-4 h-4 object-contain dark:invert dark:opacity-90" />
                    <span>Return Date & Time <span className="text-red-500">*</span></span>
                  </label>

                  <div
                    onClick={() => {
                      setIsReturnPickerOpen(!isReturnPickerOpen);
                      setIsPickupPickerOpen(false);
                    }}
                    className={`min-h-[44px] px-3 py-2 rounded-lg cursor-pointer transition-all flex items-center ${
                      isReturnPickerOpen
                        ? 'border border-[#3b82f6] shadow-[0_0_0_3px_rgba(59,130,246,0.18)] bg-white dark:bg-[#0d1526]'
                        : 'hover:bg-gray-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <input
                      type="text"
                      readOnly
                      value={returnDateStr}
                      placeholder="MM/DD/YYYY 00:00 PM"
                      className="w-full text-sm sm:text-base font-medium text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 outline-none bg-transparent cursor-pointer"
                    />
                  </div>

                  {isReturnPickerOpen && (
                    <CalendarPopup
                      selectedDay={returnDay}
                      onSelectDay={handleSelectReturnDay}
                      selectedTime={returnTime}
                      onSelectTime={handleSelectReturnTime}
                      onClose={() => setIsReturnPickerOpen(false)}
                    />
                  )}
                </div>
              )}

              {/* Bottom Row: Radio Options & Continue Button */}
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4">
                <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                  {['One Way', 'Round Way', 'Hourly'].map((option) => (
                    <RadioOptionPill
                      key={option}
                      label={option}
                      selected={tripType === option}
                      onClick={() => setTripType(option)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#0e52ff] hover:bg-[#0038c4] text-white font-bold text-base px-10 py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-[0_12px_24px_rgba(14,82,255,0.35)] active:scale-95"
                >
                  <span>Continue</span>
                  <svg
                    className="w-5 h-5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            /* ══════ Airport Rental Form ══════ */
            <div key="airport-tab" className="animate-panel-enter">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-start">
                <CarSelectorField
                  dropdownRef={dropdownRef}
                  selectedCar={selectedCar}
                  isDropdownOpen={isDropdownOpen}
                  onToggle={() => setIsDropdownOpen(!isDropdownOpen)}
                  onSelectCar={(car) => {
                    setSelectedCar(car);
                    setIsDropdownOpen(false);
                  }}
                />

                {/* Field 2: Select Airport */}
                <div className="lg:border-r lg:border-[#f0f0f0] dark:lg:border-slate-700/70 lg:pr-6">
                  <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
                    <span className="w-3 h-3 rounded-full bg-[#fdd300] inline-block shadow-sm" />
                    <span>Airport <span className="text-red-500">*</span></span>
                  </label>
                  <div className="py-1 min-h-[44px] flex items-center">
                    <select
                      value={selectedAirport}
                      onChange={(e) => setSelectedAirport(e.target.value)}
                      className="w-full text-sm font-medium text-gray-800 dark:text-white outline-none bg-transparent cursor-pointer"
                    >
                      {airportsData.map((airport, idx) => (
                        <option key={idx} value={airport.value} className="bg-white dark:bg-[#111a2e] text-gray-800 dark:text-white">
                          {airport.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Field 3: Address */}
                <div className="lg:border-r lg:border-[#f0f0f0] dark:lg:border-slate-700/70 lg:pr-6">
                  <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
                    <span className="w-3 h-3 rounded-full bg-[#0e52ff] dark:bg-[#3b82f6] inline-block shadow-sm" />
                    <span>{airportTripType === 'From Airport' ? 'Drop-off Address' : 'Pickup Address'} <span className="text-red-500">*</span></span>
                  </label>
                  <div className="py-1 min-h-[44px] flex items-center">
                    <input
                      type="text"
                      placeholder="Enter Destination Address"
                      className="w-full text-sm sm:text-base font-medium text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-slate-500 outline-none bg-transparent"
                    />
                  </div>
                </div>

                {/* Field 4: Pickup Date & Time for Airport */}
                <div className="relative" ref={pickupPickerRef}>
                  <label className="flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#121212] dark:text-slate-100 mb-3">
                    <img src="/assets/icon/fi_12516022.svg" alt="Calendar Icon" className="w-4 h-4 object-contain dark:invert dark:opacity-90" />
                    <span>Pickup Date & Time <span className="text-red-500">*</span></span>
                  </label>
                  <div
                    onClick={() => setIsPickupPickerOpen(!isPickupPickerOpen)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg flex items-center cursor-pointer transition-all ${
                      isPickupPickerOpen
                        ? 'border border-[#3b82f6] shadow-[0_0_0_3px_rgba(59,130,246,0.18)] bg-white dark:bg-[#0d1526]'
                        : 'hover:bg-gray-50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <input
                      type="text"
                      readOnly
                      value={pickupDateStr}
                      className="w-full text-sm sm:text-base font-medium text-gray-800 dark:text-white outline-none bg-transparent cursor-pointer"
                    />
                  </div>

                  {isPickupPickerOpen && (
                    <CalendarPopup
                      selectedDay={pickupDay}
                      onSelectDay={handleSelectPickupDay}
                      selectedTime={pickupTime}
                      onSelectTime={handleSelectPickupTime}
                      onClose={() => setIsPickupPickerOpen(false)}
                    />
                  )}
                </div>
              </div>

              {/* Bottom Row for Airport Rental */}
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <RadioOptionPill
                    label="From Airport"
                    selected={airportTripType === 'From Airport'}
                    onClick={() => setAirportTripType('From Airport')}
                  />
                  <RadioOptionPill
                    label="From Home / City"
                    selected={airportTripType === 'From Home'}
                    onClick={() => setAirportTripType('From Home')}
                  />
                </div>

                <button
                  type="button"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#0e52ff] hover:bg-[#0038c4] text-white font-bold text-base px-10 py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-[0_12px_24px_rgba(14,82,255,0.35)] active:scale-95"
                >
                  <span>Continue</span>
                  <svg
                    className="w-5 h-5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
