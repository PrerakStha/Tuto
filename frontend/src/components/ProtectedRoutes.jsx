import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoutes({children, roles}){
    const { user, loading } = useAuth();

    if(loading) return <p className="center-text">Loading...</p>;
    if(!user) return <Navigate to= "/login" replace />
    if(roles && !roles.includes(user.role)){
        return( <Navigate to = {homePathFor(user.role)} replace />)
    }

    return children;
}

export function homePathFor(role){
    if(role === "tutor") return "/tutor/dashboard"
    if(role === "admin") return "/admin/dashboard"
    return "/dashboard"
}