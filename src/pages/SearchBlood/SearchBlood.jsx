import { useState,useEffect } from "react";
import { db } from "../../firebase";
import { collection,getDocs } from "firebase/firestore";

function SearchBlood(){

const [city,setCity]=useState("");
const [blood,setBlood]=useState("");
const [donors,setDonors]=useState([]);
const [result,setResult]=useState([]);

useEffect(()=>{

const loadDonors=async()=>{
const snap = await getDocs(collection(db,"donors"));
setDonors(snap.docs.map(doc=>({...doc.data(),id:doc.id})));
};

loadDonors();

},[]);

const search=()=>{

const filtered = donors.filter(d=>
d.city.toLowerCase().includes(city.toLowerCase()) &&
d.blood===blood
);

setResult(filtered);

};

return(

<div style={{padding:"40px"}}>

<h1>Search Blood by Location</h1>

<input
placeholder="City"
onChange={(e)=>setCity(e.target.value)}
/>

<select onChange={(e)=>setBlood(e.target.value)}>

<option>Select Blood</option>
<option>A+</option>
<option>B+</option>
<option>O+</option>
<option>AB+</option>

</select>

<button onClick={search}>Search</button>

<div>

{result.map(d=>(
<div key={d.id}>

<h3>{d.name}</h3>
<p>{d.blood}</p>
<p>{d.city}</p>
<p>{d.phone}</p>

</div>
))}

</div>

</div>

);

}

export default SearchBlood;