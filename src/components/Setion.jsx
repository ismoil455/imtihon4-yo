import { useState } from "react";
import { Calendar, User, Bed, Building2, Plus } from "lucide-react";
import rasim from '../assets/Frame 36.png'

export default function Setion() {
  const [destination, setDestination] = useState("Istanbul, Turkey");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1 room, 1 guest");

  const [isCityOpen, setIsCityOpen] = useState(false);
  const [isGuestOpen, setIsGuestOpen] = useState(false);

  const toggleCityDropdown = () => {
    setIsCityOpen(!isCityOpen);
    setIsGuestOpen(false);
  };
  const toggleGuestDropdown = () => {
    setIsGuestOpen(!isGuestOpen);
    setIsCityOpen(false);
  };
  const handleCitySelect = (value) => {
    setDestination(value);
    setIsCityOpen(false);
  };
  const handleGuestSelect = (value) => {
    setGuests(value);
    setIsGuestOpen(false);
  };

  return (
    <div><img src={rasim} alt=""  className='W-full'/>
  
    <div className="flex justify-center items-center top-[-100px] bg-gray-100">
       
      <div className="bg-white p-6 rounded-2xl shadow-md absolute top-100 max-w-5xl">
        <h2 className="text-xl font-semibold text-green-900 mb-4">
          Where are you flying?
        </h2>

        <div className="flex flex-wrap items-center gap-10">
      
          <div className="relative inline-block text-left w-56">
            <button
              onClick={toggleCityDropdown}
              className="flex items-center border rounded-md px-3 py-2 w-full justify-between hover:bg-gray-50"
            >
              <div className="flex items-center">
                <Bed className="text-green-900 mr-2" size={18} />
                <span className="text-gray-800">{destination}</span>
              </div>
              <span className="text-gray-500">▼</span>
            </button>

            {isCityOpen && (
              <div className="absolute mt-2 w-full bg-white border rounded-md shadow-lg z-10">
                <ul className="py-1 text-gray-700">
                  {["Toshkent", "Samarqand", "Buxoro", "Xiva", "Namangan"].map(
                    (city) => (
                      <li
                        key={city}
                        onClick={() => handleCitySelect(city)}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {city}
                      </li>
                    )
                  )}
                </ul>
              </div>
            )}
          </div>

        
          <div className="flex items-center border rounded-md px-3 py-2 w-40 bg-white">
            <Calendar className="text-green-900 mr-2" size={18} />
            <input
              type="date"
              className="outline-none w-full text-gray-800"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>

          <div className="flex items-center border rounded-md px-3 py-2 w-40 bg-white">
            <Calendar className="text-green-900 mr-2" size={18} />
            <input
              type="date"
              className="outline-none w-full text-gray-800"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>

    
          <div className="relative inline-block text-left w-56">
            <button
              onClick={toggleGuestDropdown}
              className="flex items-center border rounded-md px-3 py-2 w-full justify-between hover:bg-gray-50"
            >
              <div className="flex items-center">
                <User className="text-green-900 mr-2" size={18} />
                <span className="text-gray-800">{guests}</span>
              </div>
              <span className="text-gray-500">▼</span>
            </button>

            {isGuestOpen && (
              <div className="absolute mt-2 w-full bg-white border rounded-md shadow-lg z-10">
                <ul className="py-1 text-gray-700">
                  {[
                    "1 room, 1 guest",
                    "1 room, 2 guests",
                    "1 room, 3 guests",
                    "1 room, 4 guests",
                  ].map((opt) => (
                    <li
                      key={opt}
                      onClick={() => handleGuestSelect(opt)}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {opt}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

         
          <button className="bg-green-300 hover:bg-green-400 transition relative left-190 rounded-md px-4 py-2 flex items-center gap-2 text-green-900 font-medium">
            <Building2 size={18} />
            Show Places
          </button>
        </div>

     
        {/* <div className="mt-4 flex items-center gap-2 text-gray-700 cursor-pointer hover:underline">
          <Plus size={16} />
          <span>Add Promo Code</span>
        </div> */}
      </div>
    </div></div>
  );
}
