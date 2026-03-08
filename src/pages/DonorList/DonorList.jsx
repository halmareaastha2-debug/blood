import { useState, useEffect } from "react";
import styles from "./DonorList.module.css";
import { db } from "../../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

function DonorList(){

  const [donors,setDonors] = useState([]);

  const fetchDonors = async () => {

    const querySnapshot = await getDocs(collection(db,"donors"));

    const list = querySnapshot.docs.map(doc => ({
      id:doc.id,
      ...doc.data()
    }));

    setDonors(list);
  };

  useEffect(()=>{
    fetchDonors();
  },[]);

  const deleteDonor = async (id) => {

    await deleteDoc(doc(db,"donors",id));

    alert("Donor Deleted");

    fetchDonors();
  };

  return(

    <div className={styles.container}>

      <h1>Blood Donor List</h1>

      <div className={styles.grid}>

        {donors.map((d)=>(
          
          <div key={d.id} className={styles.card}>

            <h3>{d.name}</h3>

            <span className={styles.blood}>
              {d.blood}
            </span>

            <p>📞 {d.phone}</p>

            <button
              className={styles.delete}
              onClick={()=>deleteDonor(d.id)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default DonorList;