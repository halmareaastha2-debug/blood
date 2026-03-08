import { useEffect, useState } from "react";
import { auth } from "../../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import styles from "./Profile.module.css";

function Profile(){

const [user,setUser] = useState(null);

useEffect(()=>{

const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
setUser(currentUser);
});

return ()=>unsubscribe();

},[]);

const logout = async () => {

await signOut(auth);

alert("Logged out successfully");

};

if(!user){
return <h2 style={{textAlign:"center"}}>Please Login</h2>
}

return(

<div className={styles.container}>

<div className={styles.card}>

<img
src={user.photoURL}
alt="profile"
className={styles.avatar}
/>

<h2>{user.displayName}</h2>

<p>{user.email}</p>

<button
onClick={logout}
className={styles.logout}
>

Logout

</button>

</div>

</div>

)

}

export default Profile;