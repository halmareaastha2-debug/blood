import { useState } from "react"
import styles from "./BloodSearch.module.css"

function BloodSearch(){

  const donors=[
    {name:"Rohit",blood:"A+",city:"Pune"},
    {name:"Amit",blood:"O+",city:"Mumbai"},
    {name:"Priya",blood:"B+",city:"Delhi"},
    {name:"Neha",blood:"AB+",city:"Nagpur"}
  ]

  const [search,setSearch]=useState("")

  const result=donors.filter(d=>
    d.blood.toLowerCase().includes(search.toLowerCase())
  )

  return(

    <div className={styles.container}>

      <h2>Search Blood Group</h2>

      <input
        placeholder="Enter blood group..."
        onChange={(e)=>setSearch(e.target.value)}
      />

      <div className={styles.results}>

        {result.map((d,i)=>(
          <div key={i} className={styles.card}>

            <h3>{d.name}</h3>
            <p>{d.blood}</p>
            <p>{d.city}</p>

          </div>
        ))}

      </div>

    </div>

  )

}

export default BloodSearch