import React from "react";
import { PieChart, Pie, Tooltip, LineChart, Line, XAxis, YAxis } from "recharts";

function Dashboard({transactions}){

  const income = transactions.filter(t=>t.type==="income")
    .reduce((a,b)=>a+b.amount,0);

  const expense = transactions.filter(t=>t.type==="expense")
    .reduce((a,b)=>a+b.amount,0);

  const balance = income-expense;

  const categoryData = Object.values(
    transactions.reduce((acc,t)=>{
      if(t.type==="expense"){
        acc[t.category]=(acc[t.category]||0)+t.amount;
      }
      return acc;
    },{})
  ).map((val,i)=>({name:"Cat"+i,value:val}));

  return (
    <div>
      <div className="flex">
        <div className="card">Balance ₹{balance}</div>
        <div className="card">Income ₹{income}</div>
        <div className="card">Expense ₹{expense}</div>
      </div>

      <div className="flex" style={{marginTop:"20px"}}>
        <div className="card">
          <h3>Spending Breakdown</h3>
          <PieChart width={250} height={250}>
            <Pie data={categoryData} dataKey="value" outerRadius={80}/>
            <Tooltip/>
          </PieChart>
        </div>

        <div className="card">
          <h3>Trend</h3>
          <LineChart width={300} height={250} data={transactions}>
            <XAxis dataKey="date"/>
            <YAxis/>
            <Line dataKey="amount"/>
          </LineChart>
        </div>
      </div>
    </div>
  )
}
export default Dashboard;
