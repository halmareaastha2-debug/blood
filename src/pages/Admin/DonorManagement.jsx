import { useState } from "react"
import styles from "./DonorManagement.module.css"

function DonorManagement(){

  const [donors,setDonors] = useState([])

  const [name,setName] = useState("")
  const [blood,setBlood] = useState("")
  const [city,setCity] = useState("")

  const addDonor=(e)=>{

    e.preventDefault()

    const newDonor={
      id:Date.now(),
      name,
      blood,
      city
    }

    setDonors([...donors,newDonor])

    setName("")
    setBlood("")
    setCity("")
  }

  return(

    <div className={styles.container}>

      <h1>Donor Registration</h1>

      <form onSubmit={addDonor}>

        <input
          placeholder="Donor Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          placeholder="Blood Group"
          value={blood}
          onChange={(e)=>setBlood(e.target.value)}
        />

        <input
          placeholder="City"
          value={city}
          onChange={(e)=>setCity(e.target.value)}
        />

        <button>Add Donor</button>

      </form>


      <div className={styles.list}>

        {donors.map((d)=>(
          <div key={d.id} className={styles.card}>

            <h3>{d.name}</h3>
            <p>{d.blood}</p>
            <p>{d.city}</p>

          </div>
        ))}

      </div>

    </div>

  )

}

export default DonorManagement