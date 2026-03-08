import styles from "./DonorCard.module.css";

function DonorCard({name,blood,phone}){

  return(

    <div className={styles.card}>

      <h3>{name}</h3>
      <p>Blood Group: {blood}</p>
      <p>Phone: {phone}</p>

    </div>

  )

}

export default DonorCard