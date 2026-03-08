import { useEffect,useState } from "react";
import { db } from "../../firebase";
import { collection,onSnapshot } from "firebase/firestore";
import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer } from "recharts";

function AdminDashboard(){

const [donors,setDonors]=useState([]);
const [stock,setStock]=useState([]);

useEffect(()=>{

const unsub1 = onSnapshot(collection(db,"donors"),snap=>{
setDonors(snap.docs.map(doc=>({...doc.data(),id:doc.id})));
});

const unsub2 = onSnapshot(collection(db,"stock"),snap=>{
setStock(snap.docs.map(doc=>({...doc.data(),id:doc.id})));
});

return ()=>{unsub1();unsub2();};

},[]);

return(

<div style={{padding:"40px"}}>

<h1>Admin Dashboard</h1>

<div style={{display:"flex",gap:"20px",flexWrap:"wrap"}}>

<div style={{background:"white",padding:"20px",borderRadius:"8px"}}>
<h3>Total Donors</h3>
<p>{donors.length}</p>
</div>

</div>

<h2>Blood Stock Analytics</h2>

<div style={{width:"100%",height:"300px"}}>

<ResponsiveContainer>

<BarChart data={stock}>

<XAxis dataKey="id"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="units" fill="#c62828"/>

</BarChart>

</ResponsiveContainer>

</div>

<h2>Donor Table</h2>

<table border="1" cellPadding="10">

<thead>
<tr>
<th>Name</th>
<th>Blood</th>
<th>Phone</th>
<th>City</th>
</tr>
</thead>

<tbody>

{donors.map(d=>(
<tr key={d.id}>
<td>{d.name}</td>
<td>{d.blood}</td>
<td>{d.phone}</td>
<td>{d.city}</td>
</tr>
))}

</tbody>

</table>

</div>

);

}

export default AdminDashboard;