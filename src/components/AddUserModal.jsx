import React, { useState } from "react";

const AddUserModal = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [photo, setPhoto] = useState(null);

  const createEntry = () => ({
    Date_Time: new Date().toISOString().slice(0, 16).replace("T", " "),
    Ear: "Right",
    Frequency_Hz: "",
    Threshold_dBHL: "",
    Response: "",
    Duration_ms: "",
    Step_Size_DB: "",
  });

  const [entries, setEntries] = useState([createEntry()]);

  if (!isOpen) return null;

  const addEntry = () => {
    setEntries([...entries, createEntry()]);
  };

  const updateEntry = (i, field, value) => {
    const upd = [...entries];
    upd[i][field] = value;
    setEntries(upd);
  };

  const uploadPhoto = async () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => setPhoto(e.target.files[0]);
    input.click();
  };

  const handleSave = async () => {
    if (!name || !photo) return;

    const formData = new FormData();
    formData.append("photo", photo);
    formData.append("username", name);

    const res = await fetch("http://localhost:5000/upload-photo", {
      method: "POST",
      body: formData,
    });

    const photoData = await res.json();

    onSave({
      name,
      age,
      photo: photoData.filePath,
      testData: entries,
    });

    setName("");
    setAge("");
    setPhoto(null);
    setEntries([createEntry()]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-slate-800 border border-slate-700 p-6 rounded-2xl shadow-xl w-[400px] max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold text-cyan-400 mb-4">Add User</h2>

        <input
          type="text"
          placeholder="Name"
          className="w-full mb-3 px-3 py-2 rounded-md bg-slate-900 text-white border border-slate-700"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          className="w-full mb-3 px-3 py-2 rounded-md bg-slate-900 text-white border border-slate-700"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button
          className="px-4 py-2 mb-4 rounded-md bg-cyan-500 text-black font-semibold hover:bg-cyan-400"
          onClick={uploadPhoto}
        >
          Upload Photo
        </button>

        <h3 className="text-lg text-cyan-300 mt-3 mb-2">Hearing Test Entries</h3>

        {entries.map((entry, i) => (
          <div key={i} className="border border-slate-700 rounded-xl p-4 mb-4 bg-slate-900">

            <select
              className="w-full mb-2 px-3 py-2 bg-slate-800 rounded-md text-white"
              value={entry.Ear}
              onChange={(e) => updateEntry(i, "Ear", e.target.value)}
            >
              <option>Right</option>
              <option>Left</option>
            </select>

            <input
              type="number"
              placeholder="Frequency_Hz"
              className="w-full mb-2 px-3 py-2 bg-slate-800 rounded-md text-white"
              value={entry.Frequency_Hz}
              onChange={(e) => updateEntry(i, "Frequency_Hz", e.target.value)}
            />

            <input
              type="number"
              placeholder="Threshold_dBHL"
              className="w-full mb-2 px-3 py-2 bg-slate-800 rounded-md text-white"
              value={entry.Threshold_dBHL}
              onChange={(e) => updateEntry(i, "Threshold_dBHL", e.target.value)}
            />

            <input
              type="number"
              placeholder="Response"
              className="w-full mb-2 px-3 py-2 bg-slate-800 rounded-md text-white"
              value={entry.Response}
              onChange={(e) => updateEntry(i, "Response", e.target.value)}
            />

            <input
              type="number"
              placeholder="Duration_ms"
              className="w-full mb-2 px-3 py-2 bg-slate-800 rounded-md text-white"
              value={entry.Duration_ms}
              onChange={(e) => updateEntry(i, "Duration_ms", e.target.value)}
            />

            <input
              type="number"
              placeholder="Step_Size_DB"
              className="w-full mb-2 px-3 py-2 bg-slate-800 rounded-md text-white"
              value={entry.Step_Size_DB}
              onChange={(e) => updateEntry(i, "Step_Size_DB", e.target.value)}
            />
          </div>
        ))}

        <button
          className="w-full py-2 bg-slate-600 text-white rounded-md hover:bg-slate-500"
          onClick={addEntry}
        >
          + Add Row
        </button>

        <div className="flex justify-end gap-2 mt-4">
          <button
            className="px-4 py-2 rounded-md bg-slate-700 text-gray-300 hover:bg-slate-600"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="px-4 py-2 rounded-md bg-cyan-500 text-black font-semibold hover:bg-cyan-400"
            onClick={handleSave}
          >
            Save User
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddUserModal;
