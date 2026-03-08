import { auth, provider } from "../../firebase";
import { signInWithPopup } from "firebase/auth";
import styles from "./Login.module.css";

function Login() {

  const googleLogin = async () => {

    try {

      await signInWithPopup(auth, provider);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className={styles.container}>

      <div className={styles.card}>

        <h2>Sign in</h2>

        <button
          className={styles.googleBtn}
          onClick={googleLogin}
        >
          Sign in with Google
        </button>

      </div>

    </div>

  );

}

export default Login;