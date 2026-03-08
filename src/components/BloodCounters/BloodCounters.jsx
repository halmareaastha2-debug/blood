import { useEffect, useState } from "react"
import styles from "./BloodCounters.module.css"

function BloodCounters(){

  const data=[
    {group:"A+",units:12},
    {group:"B+",units:8},
    {group:"O+",units:15},
    {group:"AB+",units:5}
  ]

  const [counts,setCounts]=useState([0,0,0,0])

  useEffect(()=>{

    data.forEach((item,index)=>{

      let start=0

      const interval=setInterval(()=>{

        start++

        setCounts(prev=>{
          const updated=[...prev]
          updated[index]=start
          return updated
        })

        if(start===item.units) clearInterval(interval)

      },60)

    })

  },[])

  return(

    <div className={styles.container}>

      {data.map((d,i)=>(
        <div key={i} className={styles.card}>

          <h2>{d.group}</h2>
          <p>{counts[i]} Units</p>

        </div>
      ))}

    </div>

  )

}

export default BloodCounters