import styles from "./Footer.module.css"

function Footer(){

  return(

    <footer className={styles.footer}>

      <div className={styles.container}>

        <div className={styles.section}>
          <h3>Blood Bank</h3>
          <p>Helping save lives through blood donation.</p>
        </div>

        <div className={styles.section}>
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Donors</p>
          <p>Request Blood</p>
        </div>

        <div className={styles.section}>
          <h3>Contact</h3>
          <p>Email: bloodbank@gmail.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      <div className={styles.bottom}>
        © 2026 Blood Bank System
      </div>

    </footer>

  )

}

export default Footer