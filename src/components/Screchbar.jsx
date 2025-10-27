import React  from "react";
import { FaBed, FaCalendarAlt, FaUser, FaSearch } from "react-icons/fa";

export default function SearchBar() {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md flex flex-wrap md:flex-nowrap items-center justify-between gap-3 max-w-6xl mx-auto border border-gray-200">
      {/* Destination */}
      <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/4">
        <FaBed className="text-green-900" />
        <div className="flex flex-col w-full">
          <label className="text-xs text-gray-500">Enter Destination</label>
          <span className="text-sm font-medium text-gray-700">Istanbul, Turkey</span>
        </div>
      </div>

      {/* Check In */}
      <div className="flex items-center justify-between border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/4">
        <div className="flex flex-col">
          <label className="text-xs text-gray-500">Check In</label>
          <span className="text-sm font-medium text-gray-700">Fri 12/2</span>
        </div>
        <FaCalendarAlt className="text-green-900" />
      </div>

      {/* Check Out */}
      <div className="flex items-center justify-between border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/4">
        <div className="flex flex-col">
          <label className="text-xs text-gray-500">Check Out</label>
          <span className="text-sm font-medium text-gray-700">Sun 12/4</span>
        </div>
        <FaCalendarAlt className="text-green-900" />
      </div>

      {/* Rooms & Guests */}
      <div className="flex items-center justify-between border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/4">
        <div className="flex items-center gap-2">
          <FaUser className="text-green-900" />
          <div className="flex flex-col">
            <label className="text-xs text-gray-500">Rooms & Guests</label>
            <span className="text-sm font-medium text-gray-700">1 room, 2 guests</span>
          </div>
        </div>
        <span className="text-gray-500 text-lg">⌄</span>
      </div>

      {/* Search Button */}
      <button className="bg-green-300 hover:bg-green-400 text-black p-3 rounded-lg flex items-center justify-center transition w-full md:w-auto">
        <FaSearch />
      </button>

    </div>
  );
}
