import React from "react";

function Insights({transactions}){
  const expenses=transactions.filter(t=>t.type==="expense");

  const highest=expenses.reduce((max,t)=> t.amount>max.amount?t:max, expenses[0]||{});

  return (
    <div className="card" style={{marginTop:"20px"}}>
      <h2>Insights</h2>
      {highest.category ? (
        <p>Highest spending: {highest.category} (₹{highest.amount})</p>
      ): <p>No data</p>}
    </div>
  )
}

export default Insights;
