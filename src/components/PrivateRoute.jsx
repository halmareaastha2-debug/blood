import { auth } from "../firebase";
import { Navigate } from "react-router-dom";

function PrivateRoute({children}){

const user = auth.currentUser;

return user ? children : <Navigate to="/login"/>

}

export default PrivateRoute;