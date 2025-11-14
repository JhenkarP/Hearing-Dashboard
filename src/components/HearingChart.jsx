import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Ear, EarOff, Waves } from "lucide-react";

const HearingChart = ({ data }) => {
  const [visibleEar, setVisibleEar] = useState("Both");

  const rightEar = data.filter((d) => d.Ear === "Right");
  const leftEar = data.filter((d) => d.Ear === "Left");

  const renderRightEar = visibleEar === "Right" || visibleEar === "Both";
  const renderLeftEar = visibleEar === "Left" || visibleEar === "Both";

  return (
    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-slate-700 max-w-3xl mx-auto transition hover:shadow-cyan-500/10">
      <div className="flex flex-col items-center mb-5">
        <h2 className="text-2xl font-semibold text-cyan-400 mb-3 tracking-wide">
          Audiogram Visualization
        </h2>

        {/* Ear Toggle */}
        <div className="flex gap-3">
          {[
            { label: "Right", icon: <Ear className="w-4 h-4" /> },
            { label: "Left", icon: <EarOff className="w-4 h-4" /> },
            { label: "Both", icon: <Waves className="w-4 h-4" /> },
          ].map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => setVisibleEar(label)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium border transition-all duration-200 ${
                visibleEar === label
                  ? "bg-cyan-500 text-black border-cyan-400 shadow-md scale-105"
                  : "bg-slate-700 text-gray-300 border-slate-600 hover:bg-slate-600"
              }`}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis
              dataKey="Frequency_Hz"
              type="number"
              scale="log"
              domain={[125,8000]}
              orientation="top" 
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              label={{
                value: "Frequency (Hz)",
                position: "top",
                offset: -5,
                fill: "#94a3b8",
              }}
            />
            <YAxis
              reversed
              domain={[120,0]}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              label={{
                value: "Threshold (dB HL)",
                angle: -90,
                position: "insideLeft",
                fill: "#94a3b8",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "6px",
                color: "#e2e8f0",
              }}
            />
            <Legend
              wrapperStyle={{
                color: "#cbd5e1",
                fontSize: 13,
              }}
            />
            {renderRightEar && (
              <Line
                data={rightEar}
                type="monotone"
                dataKey="Threshold_dBHL"
                name="Right Ear"
                stroke="#f87171"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            )}
            {renderLeftEar && (
              <Line
                data={leftEar}
                type="monotone"
                dataKey="Threshold_dBHL"
                name="Left Ear"
                stroke="#2dd4bf"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HearingChart;
