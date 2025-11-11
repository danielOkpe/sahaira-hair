import { Navigate } from "react-router"

export const RootRedirect = () => {
    return <Navigate to="/home" replace/>
}