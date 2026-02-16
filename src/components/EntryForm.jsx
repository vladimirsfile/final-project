import {useState} from "react";

const EntryForm = ({onAdd}) => {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();

        if (name && amount) {
            const newEntry = {
                itemId: Date.now(),
                name: name,
                amount: parseFloat(amount)
            };
            onAdd(newEntry)
            setName("");
            setAmount("");
        }
    };   
    
    const inputStyle = {
        fontSize: "18px",
        padding: "12px",
        margin: "12px",
        fontFamily: "calibri",
        backgroundColor: "#fff",
        border: "1px solid #d1d5db",
        borderRadius: "8px"
    };
    const buttonStyle = {
        fontSize: "18px",
        color: "white",
        padding: "12px",
        fontFamily: "calibri",
        marginLeft: "12px",
        backgroundColor: "#6b7280",
        borderRadius: "8px"
    };

  return (
    <div style={{textAlign: "left", margin: "35px auto", maxWidth: "550px"}}>
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                placeholder="Item Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
            />
            <input 
                type="number"
                name="amount"
                placeholder="Enter Amount "
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={inputStyle}
            />
            <button type="submit" style={buttonStyle}>Add Transaction</button>
        </form>        
    </div>
  )
}

export default EntryForm

