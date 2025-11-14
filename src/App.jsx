import React, { useState, useEffect } from "react";
import Papa from "papaparse";
import HearingChart from "./components/HearingChart";
import DataTable from "./components/DataTable";
import AddUserModal from "./components/AddUserModal";

function App() {
  const [data, setData] = useState([]);
  const [userInfo, setUserInfo] = useState({});
  const [usernames, setUsernames] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    Papa.parse("/test_results.csv", {
      download: true,
      header: true,
      complete: (results) => {
        const cleaned = results.data
          .filter((row) => row.Frequency_Hz && row.Username)
          .map((row) => ({
            Username: row.Username,
            Date_Time: row.Date_Time,
            Ear: row.Ear,
            Frequency_Hz: Number(row.Frequency_Hz),
            Threshold_dBHL: Number(row.Threshold_dBHL),
            Response: Number(row.Response),
            Duration_ms: Number(row.Duration_ms),
            Step_Size_DB: Number(row.Step_Size_DB),
          }));

        const uniqueUsers = [...new Set(cleaned.map((r) => r.Username))];
        setData(cleaned);
        setUsernames(uniqueUsers);
        setSelectedUser(uniqueUsers[0]);
      },
    });

    fetch("/users.json")
      .then((res) => res.json())
      .then((json) => setUserInfo(json));
  }, []);

  const filteredData = data.filter((d) => d.Username === selectedUser);

  const handleAddUser = async (newUser) => {
    await fetch("http://localhost:5000/add-user-info", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newUser.name,
        age: newUser.age,
        photo: newUser.photo,
      }),
    });

    await fetch("http://localhost:5000/add-test-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rows: newUser.testData.map((row) => ({
          Username: newUser.name,
          Date_Time: row.Date_Time,
          Ear: row.Ear,
          Frequency_Hz: Number(row.Frequency_Hz),
          Threshold_dBHL: Number(row.Threshold_dBHL),
          Response: Number(row.Response),
          Duration_ms: Number(row.Duration_ms),
          Step_Size_DB: Number(row.Step_Size_DB),
        })),
      }),
    });

    const updatedUsers = await fetch("/users.json").then((r) => r.json());
    setUserInfo(updatedUsers);

    setData((prev) => [
      ...prev,
      ...newUser.testData.map((row) => ({
        Username: newUser.name,
        ...row,
      })),
    ]);

    if (!usernames.includes(newUser.name)) {
      setUsernames((prev) => [...prev, newUser.name]);
    }
  };

  const handlePrevUser = () => {
    const index = usernames.indexOf(selectedUser);
    const newIndex = (index - 1 + usernames.length) % usernames.length;
    setSelectedUser(usernames[newIndex]);
  };

  const handleNextUser = () => {
    const index = usernames.indexOf(selectedUser);
    const newIndex = (index + 1) % usernames.length;
    setSelectedUser(usernames[newIndex]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-slate-900 to-black text-gray-100">
      <header className="bg-slate-800/70 border-b border-slate-700 shadow sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
          <h1 className="text-3xl font-bold text-cyan-400">🎧 Audiograph Dashboard</h1>
          <button
            className="px-4 py-2 bg-cyan-500 text-black font-semibold rounded-lg shadow hover:bg-cyan-400"
            onClick={() => setShowAddModal(true)}
          >
            + Add User
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-10 px-6 space-y-8">
        {filteredData.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-1/2">
              <HearingChart data={filteredData} />
            </div>

            <div className="w-full lg:w-1/2">
              <DataTable
                data={filteredData}
                name={selectedUser}
                age={userInfo[selectedUser]?.age}
                photo={userInfo[selectedUser]?.photo}
                onPrevUser={handlePrevUser}
                onNextUser={handleNextUser}
              />
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-400 py-32">Loading hearing data...</div>
        )}
      </main>

      <AddUserModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={handleAddUser}
      />

      <footer className="text-center py-6 text-sm text-gray-500 border-t border-slate-800">
        © 2025 Audiograph Visualization Suite
      </footer>
    </div>
  );
}

export default App;
