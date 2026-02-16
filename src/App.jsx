import { useState, useEffect } from "react";
import BalanceDisplay from "./components/BalanceDisplay";
import EntryForm from "./components/EntryForm";
import EntryList from "./components/EntryList";


function App() {
  const [records, setRecords] = useState(() => {
    const savedData = localStorage.getItem("ledger");
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem("ledger", JSON.stringify(records));
  }, [records]);

  const addRecord = (newData) => {
    setRecords([...records, newData]);
  };

  const removeRecord = (itemId) => {
    setRecords(records.filter(record => record.itemId != itemId));
  };

  const appStyle = {
    padding: "40px",
    margin: "40px auto",
    maxWidth: "650px",
    border: "solid 2px #e5e7eb",
    backgroundColor: "#cbd5e1",
    borderRadius: "13px",
    fontFamily: "calibri"
  }

  return (
    <div style={appStyle}>
      <h2 style={{textAlign: "center"}}>Budget Tracker</h2>
      <BalanceDisplay total={records} />
      <EntryForm onAdd={addRecord}/> 
      <EntryList items={records} onDelete={removeRecord}/>
    </div>  
  )
}

export default App