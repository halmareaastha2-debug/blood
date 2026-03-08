import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer } from "recharts"
import styles from "./Analytics.module.css"

function Analytics(){

  const data=[
    {group:"A+",units:12},
    {group:"B+",units:8},
    {group:"O+",units:15},
    {group:"AB+",units:5}
  ]

  return(

    <div className={styles.container}>

      <h1>Blood Stock Analytics</h1>

      <div className={styles.chart}>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={data}>

            <XAxis dataKey="group"/>
            <YAxis/>
            <Tooltip/>

            <Bar dataKey="units" fill="#c62828"/>

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  )

}

export default Analytics