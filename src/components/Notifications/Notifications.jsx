import { useEffect,useState } from "react";
import { db } from "../../firebase";
import { collection,onSnapshot } from "firebase/firestore";
import { FaBell } from "react-icons/fa";
import styles from "./Notifications.module.css";

function Notifications(){

const [requests,setRequests] = useState([]);
const [show,setShow] = useState(false);

useEffect(()=>{

const unsub = onSnapshot(collection(db,"requests"),(snapshot)=>{

const list = snapshot.docs.map(doc=>({
id:doc.id,
...doc.data()
}));

setRequests(list);

});

return ()=>unsub();

},[]);

const pending = requests.filter(r=>r.status==="pending");

return(

<div className={styles.container}>

{/* <div
className={styles.bell}
onClick={()=>setShow(!show)}
>

<FaBell/>

{pending.length > 0 && (

<span className={styles.count}>
{pending.length}
</span>

)}

</div> */}

{show && (

<div className={styles.dropdown}>

<h4>Notifications</h4>

{pending.length === 0 && <p>No new requests</p>}

{pending.map(r=>(

<div key={r.id} className={styles.item}>

<p>Blood Request</p>
<p><b>{r.blood}</b></p>

</div>

))}

</div>

)}

</div>

)

}

export default Notifications