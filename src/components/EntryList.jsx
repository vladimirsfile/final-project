import React from 'react'

const EntryList = ({items, onDelete}) => {
  return (
    <div style={{margin: "35px auto", maxWidth:"550px", fontFamily: "calibri",}}>
        <h3>Transaction History</h3>
        <ul>
            {items.map((item) => (
            <li style={{fontSize: "18px", marginTop: "12px", display: "flex", 
                        alignItems: "center", justifyContent: "space-between"}} key={item.itemId}>
                <span style={{flex: 1, textAlign: "left"}}>{item.name}</span>
                <span style={{flex: 1, textAlign: "center"}}>{item.amount}</span>
                <button style={{flex: 1, textAlign: "right", marginLeft: "20px"}} 
                onClick={() => onDelete(item.itemId)}>Delete </button>
            </li>
            ))}
        </ul>

    </div>
  )
}

export default EntryList
