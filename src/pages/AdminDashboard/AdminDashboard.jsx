import styles from "./AdminDashboard.module.css"

function AdminDashboard(){

  return(

    <div className={styles.dashboard}>

      <aside className={styles.sidebar}>

        <h2>Admin</h2>

        <ul>
          <li>Dashboard</li>
          <li>Donors</li>
          <li>Blood Stock</li>
          <li>Requests</li>
        </ul>

      </aside>


      <main className={styles.main}>

        <h1>Admin Dashboard</h1>

        <div className={styles.cards}>

          <div className={styles.card}>
            <h3>Total Donors</h3>
            <p>120</p>
          </div>

          <div className={styles.card}>
            <h3>Blood Units</h3>
            <p>350</p>
          </div>

          <div className={styles.card}>
            <h3>Requests</h3>
            <p>45</p>
          </div>

        </div>

      </main>

    </div>

  )

}

export default AdminDashboard