import React from "react";

const DataTable = ({ data, name, age, photo, onPrevUser, onNextUser }) => {
  
  // Table columns (Date_Time removed)
  const columns = [
    "Ear",
    "Frequency_Hz",
    "Threshold_dBHL",
    "Response",
    "Duration_ms",
    "Step_Size_DB",
  ];

  // Get the first Date_Time for display
  const displayDate = data.length > 0 ? data[0].Date_Time : "";

  return (
    <div className="overflow-x-auto bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-slate-700 transition hover:shadow-cyan-500/10">

      {/* ------- USER HEADER WITH ARROWS ------- */}
      <div className="flex flex-col items-center mb-6">

        <div className="flex items-center gap-4">
          <button
            onClick={onPrevUser}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-full text-cyan-300 text-xl"
          >
            ◀
          </button>

          <img
            src={photo}
            alt="Profile"
            className="w-20 h-20 rounded-full border-2 border-cyan-400 shadow-md object-cover"
          />

          <button
            onClick={onNextUser}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-full text-cyan-300 text-xl"
          >
            ▶
          </button>
        </div>

        <h2 className="text-2xl font-bold text-cyan-400 tracking-wide mt-3">
          {name}
        </h2>
        <p className="text-gray-400 text-sm mt-1">Age: {age}</p>

        {/* ⭐ DISPLAY DATE HERE */}
        <p className="text-gray-400 text-sm mt-1">
          Date: <span className="text-cyan-300">{displayDate}</span>
        </p>

      </div>

      {/* ------- TABLE TITLE ------- */}
      <h2 className="text-xl font-semibold text-cyan-400 mb-4 text-center tracking-wide">
        Hearing Test Data
      </h2>

      {/* ------- TABLE ------- */}
      <div className="overflow-x-auto rounded-xl">
        <table className="min-w-full border-collapse border border-slate-700 text-sm text-center text-gray-200">
          <thead className="bg-slate-700/70 text-gray-300">
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="border border-slate-700 px-3 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider"
                >
                  {col.replace(/_/g, " ")}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="bg-slate-900/50">
            {data.map((row, i) => (
              <tr
                key={i}
                className="hover:bg-slate-700/50 transition-all duration-150 cursor-pointer"
              >
                {columns.map((col) => (
                  <td
                    key={col}
                    className="border border-slate-800 px-3 py-2 text-xs sm:text-sm text-gray-300"
                  >
                    {row[col]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
