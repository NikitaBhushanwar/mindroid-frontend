import React, { useEffect, useState } from "react";
import WatermarkBg from "../assets/WatermarkBg.jpg";

const YearMonthForm = () => {
  const [magazines, setMagazines] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  useEffect(() => {
    fetch("http://localhost:5050/api/magazines")
      .then((res) => res.json())
      .then((data) => setMagazines(data))
      .catch((err) => console.error(err));
  }, []);

  // unique years from DB
  const years = [...new Set(magazines.map((m) => m.year))];

  // months based on selected year
  const monthOptions = magazines
    .filter((m) => m.year === selectedYear)
    .map((m) => m.month);

  const handleSubmit = (e) => {
    e.preventDefault();

    const match = magazines.find(
      (m) => m.year === selectedYear && m.month === selectedMonth
    );

    if (match) {
      window.location.href = match.goto;
    } else {
      alert("No Magazine available!");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-center bg-no-repeat h-auto flex flex-col md:flex-row gap-6 items-center justify-center my-10 bg-base-100/70 backdrop-blur-md p-6 rounded-2xl shadow-xl ring-1 ring-primary/10 form"
      style={{ backgroundImage: `url(${WatermarkBg})` }}
    >
      {/* Year Dropdown */}
      <div className="form-control w-full max-w-xs">
        <label className="label">
          <span className="label-text text-primary font-semibold text-[#050a30]">
            Year
          </span>
        </label>

        <select
          className="select select-bordered select-primary bg-[#050a30] text-zinc-100 px-4 py-2"
          value={selectedYear}
          onChange={(e) => {
            setSelectedYear(e.target.value);
            setSelectedMonth("");
          }}
        >
          <option value="" disabled>
            Pick a year
          </option>

          {years.map((year, idx) => (
            <option key={idx}>{year}</option>
          ))}
        </select>
      </div>

      {/* Month Dropdown */}
      <div className="form-control w-full max-w-xs">
        <label className="label">
          <span className="label-text text-primary font-semibold text-[#050a30]">
            Month
          </span>
        </label>

        <select
          className="select select-bordered select-primary bg-[#050a30] text-zinc-100 px-4 py-2"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          <option value="" disabled>
            Pick a month
          </option>

          {monthOptions.map((month, idx) => (
            <option key={idx}>{month}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="btn bg-[#f77416] text-white mt-6 md:mt-8 w-full md:w-auto px-4 py-2"
      >
        Get Magazine
      </button>
    </form>
  );
};

export default YearMonthForm;