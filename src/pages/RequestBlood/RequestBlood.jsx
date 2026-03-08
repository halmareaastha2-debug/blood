import { useState } from "react";
import styles from "./RequestBlood.module.css";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function RequestBlood(){

  const [name,setName] = useState("");
  const [blood,setBlood] = useState("");
  const [hospital,setHospital] = useState("");
  const [phone,setPhone] = useState("");
  const [urgency,setUrgency] = useState("");

  const handleSubmit = async (e)=>{

    e.preventDefault();

    try{

      await addDoc(collection(db,"requests"),{
        name,
        blood,
        hospital,
        phone,
        urgency,
        status:"pending"
      });

      alert("Blood Request Submitted");

      setName("");
      setBlood("");
      setHospital("");
      setPhone("");
      setUrgency("");

    }catch(error){

      console.log(error);

    }

  };

  return(

    <div className={styles.container}>

      <div className={styles.card}>

        <h2>Request Blood</h2>

        <p>
          Fill the form below to request blood.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Patient Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
          />

          <select
            value={blood}
            onChange={(e)=>setBlood(e.target.value)}
            required
          >

            <option value="">Select Blood Group</option>
            <option>A+</option>
            <option>B+</option>
            <option>O+</option>
            <option>AB+</option>
            <option>A-</option>
            <option>B-</option>
            <option>O-</option>
            <option>AB-</option>

          </select>

          <input
            type="text"
            placeholder="Hospital Name"
            value={hospital}
            onChange={(e)=>setHospital(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Contact Number"
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
            required
          />

          <select
            value={urgency}
            onChange={(e)=>setUrgency(e.target.value)}
            required
          >

            <option value="">Urgency Level</option>
            <option>Normal</option>
            <option>Urgent</option>
            <option>Emergency</option>

          </select>

          <button type="submit">
            Submit Request
          </button>

        </form>

      </div>

    </div>

  );

}

export default RequestBlood;