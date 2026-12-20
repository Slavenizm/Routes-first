import { Navigate } from "react-router"

function PrivateRoute({ children,isLoggedIn }) {


    if (!isLoggedIn) {
        return <Navigate to='/' />
    }
    return children;

}

export default PrivateRoute