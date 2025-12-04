import { useState } from "react";
import "./App.css";

function App() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const handleAddPatient = (e) => {
    e.preventDefault();
    if (!name || !age || !gender) return alert("Please fill all fields");

    const newPatient = { id: Date.now(), name, age, gender };
    setPatients([...patients, newPatient]);
    setName("");
    setAge("");
    setGender("");
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>QuickHealth Tracker</h1>
        <p>Your simple patient tracking solution</p>
      </header>

      <section className="form-section">
        <h2>Add New Patient</h2>
        <form onSubmit={handleAddPatient} className="patient-form">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <button type="submit">Add Patient</button>
        </form>
      </section>

      <section className="list-section">
        <h2>Patient List</h2>
        {patients.length === 0 ? (
          <p>No patients added yet.</p>
        ) : (
          <ul className="patient-list">
            {patients.map((patient) => (
              <li key={patient.id}>
                {patient.name} | {patient.age} years | {patient.gender}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
