import { useState } from "react"
import styles from "./BloodRequests.module.css"

function BloodRequests(){

  const [requests,setRequests]=useState([
    {id:1,name:"Hospital A",blood:"A+",status:"Pending"},
    {id:2,name:"Patient B",blood:"O+",status:"Pending"}
  ])

  const approve=(id)=>{

    setRequests(
      requests.map(r =>
        r.id===id ? {...r,status:"Approved"} : r
      )
    )

  }

  return(

    <div className={styles.container}>

      <h1>Blood Requests</h1>

      {requests.map(r=>(
        <div key={r.id} className={styles.card}>

          <h3>{r.name}</h3>
          <p>Blood: {r.blood}</p>
          <p>Status: {r.status}</p>

          {r.status==="Pending" &&
            <button onClick={()=>approve(r.id)}>
              Approve
            </button>
          }

        </div>
      ))}

    </div>

  )

}

export default BloodRequests