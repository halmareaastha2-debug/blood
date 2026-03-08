import { useState } from "react";
import styles from "./AddDonor.module.css";
import { db } from "../../firebase";
import { collection, addDoc, updateDoc, doc, getDoc } from "firebase/firestore";

function AddDonor() {

  const [name,setName] = useState("");
  const [blood,setBlood] = useState("");
  const [phone,setPhone] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    await addDoc(collection(db,"donors"),{
      name,
      blood,
      phone
    });

    const stockRef = doc(db,"stock",blood);
    const stockSnap = await getDoc(stockRef);

    if(stockSnap.exists()){

      const current = stockSnap.data().units;

      await updateDoc(stockRef,{
        units:current + 1
      });

    }

    alert("Donor Added & Stock Updated");

    setName("");
    setBlood("");
    setPhone("");
  };

  return (

    <div className={styles.container}>

      <h2>Add Donor</h2>

      <form onSubmit={handleSubmit} className={styles.form}>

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
          placeholder="Phone Number"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
        />

        <button type="submit">
          Add Donor
        </button>

      </form>

    </div>

  );

}

export default AddDonor;