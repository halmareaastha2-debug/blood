import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, getDocs } from "firebase/firestore";
import styles from "./BloodStock.module.css";

function BloodStock(){

const [stock,setStock] = useState([]);

useEffect(()=>{

const fetchStock = async () => {

const querySnapshot = await getDocs(collection(db,"stock"));

if(querySnapshot.empty){

setStock([
{group:"A+",units:18},
{group:"B+",units:14},
{group:"O+",units:25},
{group:"AB+",units:9},
{group:"A-",units:6},
{group:"B-",units:5},
{group:"O-",units:7},
{group:"AB-",units:3}
]);

}else{

const list = querySnapshot.docs.map(doc => ({
id:doc.id,
...doc.data()
}));

setStock(list);

}

};

fetchStock();

},[]);

const getStatus = (units) => {

if(units <= 4) return styles.low;
if(units <= 8) return styles.medium;
return styles.high;

};

return(

<div className={styles.container}>

<h1 className={styles.title}>Blood Stock Availability</h1>

<div className={styles.grid}>

{stock.map((s,index)=>(

<div key={index} className={`${styles.card} ${getStatus(s.units)}`}>

<h2>{s.group}</h2>

<p>{s.units} Units</p>

</div>

))}

</div>

</div>

);

}

export default BloodStock;