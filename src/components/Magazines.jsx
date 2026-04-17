import React, { useEffect, useState } from 'react';

const Magazines = () => {
  const [magazines, setMagazines] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5050/api/magazines")
      .then(res => res.json())
      .then(data => setMagazines(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="w-[95vw] flex flex-col gap-8 items-center my-10 px-2 md:px-32">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-16 md:gap-32 w-full">
        {magazines.map((mag, idx) => (
          <div
            key={idx}
            onClick={() => {
              localStorage.setItem("pages", JSON.stringify(mag.pages));
              localStorage.setItem("tabs", JSON.stringify(mag.tabs));

              window.location.href = "/flipbook.html";
            }}
            className="card bg-[#10194a] shadow-xl border border-primary/20 hover:scale-105 hover:shadow-2xl transition-transform duration-300 rounded-3xl cursor-pointer"
          >
            <figure className="h-48 overflow-hidden rounded-t-3xl">
              <img
                src={mag.cover}
                alt={mag.title}
                className="w-full h-full object-cover object-center"
              />
            </figure>

            <div className="card-body">
              <h2 className="card-title text-blue-200 text-[18px] font-bold">
                {mag.title}
              </h2>

              <div className="mt-4 flex items-center justify-between">
                <span className="badge bg-blue-900 text-blue-100 border-blue-700 px-3 py-2">
                  {mag.month} {mag.year}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Magazines;