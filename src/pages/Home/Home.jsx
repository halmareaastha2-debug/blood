import styles from "./Home.module.css"
import hero from "./bloodHero.jpg"
import { useNavigate } from "react-router-dom";
function Home(){
const navigate = useNavigate();

const handleRequest = () => {
  navigate("/request");
};

  const bloodGroups = [
    {group:"A+",units:12},
    {group:"B+",units:8},
    {group:"O+",units:15},
    {group:"AB+",units:5}
  ]

  return(

    <div>

      {/* HERO SECTION */}

      <section className={styles.hero}>

        <div className={styles.heroText}>

          <h1>
            Blood Bank <span>Management System</span>
          </h1>

          <p>
            Donate blood and save lives. Connect with hospitals and
            donors quickly during emergencies.
          </p>

          <button className={styles.primaryBtn}>
            Become Donor
          </button>

        </div>

        <div className={styles.heroImage}>
          <img src={hero} alt="Blood Donation"/>
        </div>

      </section>


      {/* AVAILABLE BLOOD STOCK */}

      <section className={styles.stockSection}>

        <h2 className={styles.sectionTitle}>
          Available Blood Stock
        </h2>

        <div className={styles.stockGrid}>

          {bloodGroups.map((b,i)=>(
            <div key={i} className={styles.stockCard}>

              <h3>{b.group}</h3>
              <p>{b.units} Units Available</p>

            </div>
          ))}

        </div>

      </section>


      {/* WHY DONATE BLOOD */}

      <section className={styles.whySection}>

        <h2 className={styles.sectionTitle}>
          Why Donate Blood?
        </h2>

        <div className={styles.whyGrid}>

          <div className={styles.whyCard}>
            ❤️
            <h3>Save Lives</h3>
            <p>Your blood donation can save multiple lives.</p>
          </div>

          <div className={styles.whyCard}>
            🏥
            <h3>Support Hospitals</h3>
            <p>Hospitals require blood daily for surgeries.</p>
          </div>

          <div className={styles.whyCard}>
            🤝
            <h3>Help Community</h3>
            <p>Blood donation improves community health.</p>
          </div>

        </div>

      </section>


      {/* EMERGENCY SECTION */}
{/* EMERGENCY SECTION */}

<section className={styles.emergencySection}>

<div className={styles.emergencyContent}>

<h2>Emergency Blood Needed?</h2>

<p>
Quickly find donors and request blood during emergency situations.
</p>

<button
className={styles.emergencyBtn}
onClick={handleRequest}
>
Request Blood Now
</button>

</div>

</section>

</div>


  )

}

export default Home