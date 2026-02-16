import React from 'react'

const BalanceDisplay = ({total}) => {
    const totalBalance = total.reduce((acc, record) => acc + record.amount, 0);

    const displayStyle = {
        margin: "35px auto",
        padding: "40px",
        maxWidth: "550px",
        textAlign: "left",
        backgroundColor: "#f9fafb",
        border: "1px solid #f3f4f6",
        borderRadius: "15px",
        fontFamily: "calibri"
    };
  return (
    <div style={displayStyle}>
        <h2 style={{fontWeight: "bold", color: "black", fontSize: "22px"}}>Current balance: </h2>
        <p style={{fontSize: "22px", color: totalBalance < 0 ? "red" : "green"}}> 
        ${totalBalance}</p>
    </div>
  )
}

export default BalanceDisplay
