import { Link } from "react-router-dom";
import { useEffect,useState } from "react";
import { auth } from "../../firebase";
import { onAuthStateChanged } from "firebase/auth";
import Notifications from "../Notifications/Notifications";
import styles from "./Navbar.module.css";

function Navbar(){

const [user,setUser] = useState(null);

useEffect(()=>{

const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
setUser(currentUser);
});

return ()=>unsubscribe();

},[]);

return(

<nav className={styles.navbar}>

<div className={styles.logo}>
BloodBank
</div>

<div className={styles.menu}>

<Link to="/">Home</Link>
<Link to="/add-donor">Add Donor</Link>
<Link to="/donors">Donors</Link>
<Link to="/request">Request Blood</Link>
<Link to="/stock">Blood Stock</Link>

<Notifications/>

{user ? (

<Link to="/profile">

<img
src={user.photoURL}
alt="profile"
className={styles.avatar}
/>

</Link>

) : (

<Link to="/login" className={styles.loginBtn}>
Login
</Link>

)}

</div>

</nav>

)

}

export default Navbar;