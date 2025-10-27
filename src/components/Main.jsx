import React from 'react'
import rasim1 from '../assets/Rectangle 3 (5).png'
import rasim2 from '../assets/Rectangle 3 (3).png'
import rasim3 from '../assets/Rectangle 3.png'
import rasim4 from '../assets/Rectangle 3 (4).png'

import melbourne from "../assets/Rectangle 3 (6).png";
import paris from "../assets/Rectangle 4.png";
import london from "../assets/Rectangle 5.png";
import columbia from "../assets/Rectangle 6.png";


import sri1 from "../assets/Rectangle 7.png";
import sri2 from "../assets/Rectangle 8.png";
import sri3 from "../assets/Rectangle 9.png";
import sri4 from "../assets/Rectangle 10.png";
const data = [
    {
      img: melbourne,
      city: "Melbourne",
      desc: "An amazing journey",
      price: "$ 700",
    },
    {
      img: paris,
      city: "Paris",
      desc: "A Paris Adventure",
      price: "$ 600",
    },
    {
      img: london,
      city: "London",
      desc: "London eye adventure",
      price: "$ 350",
    },
    {
      img: columbia,
      city: "Columbia",
      desc: "Amazing streets",
      price: "$ 700",
    },
  ];

const Main = () => {
  return (
    <div>
    <div className=' absolute top-170 left-30'><div>
            <h1 className='text-black ml-2 text-3xl font-semibold font-mono'>Your recent searches</h1>
            <br /> 
        <div className='flex gap-5'>

        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition p-3 w-[250px]  cursor-pointer border border-gray-100">  
    <img
      src={rasim1}
      alt="Istanbul, Turkey"
      className="w-20 h-20 object-cover rounded-lg"
    />


    <div className="ml-4">
      <h3 className="text-black font-semibold text-lg">
        Istanbul, Turkey
      </h3>
      <p className="text-gray-500 text-sm">325 places</p>
    </div>
        </div>
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition p-3 w-[260px] cursor-pointer border border-gray-100">  
    <img
      src={rasim2}
      alt="Sydney, Australia"
      className="w-20 h-20 object-cover rounded-lg"
    />


    <div className="ml-4">
      <h3 className="text-black font-semibold text-lg">
      Sydney, Australia
      </h3>
      <p className="text-gray-500 text-sm">325 places</p>
    </div>
        </div>
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition p-3 w-[260px] cursor-pointer border border-gray-100">  
    <img
      src={rasim3}
      alt="Baku, Azerbaijan"
      className="w-20 h-20 object-cover rounded-lg"
    />


    <div className="ml-4">
      <h3 className="text-black font-semibold text-lg">
      Baku, Azerbaijan
      </h3>
      <p className="text-gray-500 text-sm">325 places</p>
    </div>
        </div>
        <div className="flex items-center bg-white rounded-xl shadow-md hover:shadow-lg transition p-3 w-[260px] cursor-pointer border border-gray-100">  
    <img
      src={rasim4}
      alt="Malé, Maldives"
      className="w-20 h-20 object-cover rounded-lg"
    />


    <div className="ml-4">
      <h3 className="text-black font-semibold text-lg">
      Malé, Maldives
      </h3>
      <p className="text-gray-500 text-sm">325 places</p>
    </div>
        </div>
        </div>

        
        </div>
</div>
    <section>
    <div className="min-h-screen relative top-100  flex flex-col items-center justify-center px-6 py-12">
      <div className="flex justify-between items-center w-full max-w-7xl mb-8">
        <h2 className="text-black ml-2 text-3xl font-semibold font-mono">Fall into travel
        </h2>

    
      </div>
      <div>
       <p className='mr-120'>Going somewhere to celebrate this season? Whether you’re going home or somewhere to roam, we’ve <br /> got the travel tools to get you to your destination.</p>
       </div>
       <br />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full">
        {data.map((place, index) => (
          <div
            key={index}
            className="relative rounded-2xl overflow-hidden group shadow-lg"
          >
            <img
              src={place.img}
              alt={place.city}
              className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 p-5 w-full text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-semibold">{place.city}</h3>
                  <p className="text-sm opacity-80">{place.desc}</p>
                </div>
                <p className="text-lg font-semibold">{place.price}</p>
              </div>
              <button className="mt-4 bg-green-300 text-black font-medium w-full py-2 rounded-md hover:bg-green-400 transition">
                Book a Hotel
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </section>
    <div>
    <div className="min-h-screen  text-black flex flex-col relative top-100 items-center justify-center p-8">
        <div className="flex justify-between items-center w-full max-w-7xl mb-8">
        <h2 className="text-3xl font-semibold">Fall into travel
        </h2>
       
      </div>
      <div>
       <p className='mr-120'>Going somewhere to celebrate this season? Whether you’re going home or somewhere to roam, we’ve <br /> got the travel tools to get you to your destination.</p>
       </div>
       <br />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full max-w-7xl">
     
        <div className="bg-green-300 text-black rounded-2xl p-10 relative flex flex-col justify-between">
          <div>
            <div className="absolute top-6 right-6 bg-white rounded-md px-3 py-1 text-sm font-semibold shadow">
              From <span className="text-black font-bold block">$700</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Backpacking <br /> Sri Lanka
            </h1>

            <p className="text-gray-700 text-base leading-relaxed max-w-lg">
              Traveling is a unique experience as it's the best way to unplug
              from the pushes and pulls of daily life. It helps us to forget
              about our problems, frustrations, and fears at home. During our
              journey, we experience life in different ways. We explore new
              places, cultures, cuisines, traditions, and ways of living.
            </p>
          </div>

          <button className="mt-10 bg-white text-black font-medium py-3 rounded-md hover:bg-gray-200 transition">
            Book Flight
          </button>
        </div>

     
        <div className="grid grid-cols-2 gap-4">
          <img
            src={sri1}
            alt="Sri Lanka 1"
            className="rounded-xl object-cover w-full h-56 md:h-64 lg:h-72"
          />
          <img
            src={sri2}
            alt="Sri Lanka 2"
            className="rounded-xl object-cover w-full h-56 md:h-64 lg:h-72"
          />
          <img
            src={sri3}
            alt="Sri Lanka 3"
            className="rounded-xl object-cover w-full h-56 md:h-64 lg:h-72"
          />
          <img
            src={sri4}
            alt="Sri Lanka 4"
            className="rounded-xl object-cover w-full h-56 md:h-64 lg:h-72"
          />
        </div>
      </div>
    </div>
    </div>
</div>
  )
}

export default Main