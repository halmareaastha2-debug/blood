import { useState,useEffect } from "react";
import { db } from "../../firebase";
import { collection,onSnapshot } from "firebase/firestore";

function BloodStock(){

const [stock,setStock] = useState([]);

useEffect(()=>{

const unsubscribe = onSnapshot(collection(db,"stock"),(snapshot)=>{

const list = snapshot.docs.map(doc=>({
id:doc.id,
...doc.data()
}));

setStock(list);

});

return ()=>unsubscribe();

},[]);

return(

<div style={{padding:"40px"}}>

<h1>Blood Stock Dashboard</h1>

<div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"20px"}}>

{stock.map(s=>(
<div key={s.id} style={{
background:"white",
padding:"20px",
borderRadius:"8px",
boxShadow:"0 0 10px #ddd"
}}>

<h2>{s.id}</h2>
<p>{s.units} Units</p>

</div>
))}

</div>

</div>

);

}

export default BloodStock;