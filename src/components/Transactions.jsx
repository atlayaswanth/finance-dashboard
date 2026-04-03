import React,{useState} from "react";

function Transactions({transactions,setTransactions,role}){
  const [search,setSearch]=useState("");

  const filtered=transactions.filter(t=>t.category.toLowerCase().includes(search.toLowerCase()));

  const addTx=()=>{
    const newTx={id:Date.now(),date:"2026-04-05",amount:900,category:"Food",type:"expense"};
    setTransactions([...transactions,newTx]);
  }

  return (
    <div className="card" style={{marginTop:"20px"}}>
      <h2>Transactions</h2>
      <input placeholder="Search" value={search} onChange={e=>setSearch(e.target.value)}/>

      {role==="admin" && <button onClick={addTx}>Add</button>}

      <ul>
        {filtered.map(t=>(
          <li key={t.id}>{t.date} - {t.category} - ₹{t.amount}</li>
        ))}
      </ul>
    </div>
  )
}
export default Transactions;
