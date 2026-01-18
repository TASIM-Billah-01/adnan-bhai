import { useContext } from "react";
import { authContext } from "../provider/AuthProvider";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({children}) => {
    const {user, loading} = useContext(authContext)
    if (loading) return <p>loading ...</p>
    if(!user) return <Navigate to='/login'></Navigate>
    return children;
};

export default PrivateRoute;