import { Link } from "react-router-dom"
import './NavBar.css'

export default function NavBar() {
    return (
        <nav>
            <h1>Sahaira Hair</h1>
            <ul>
                <li><Link to={"/home"}>Home</Link></li>
                <li><Link to={"/collecion"}>Collection</Link></li>
                <li><Link to={"/about"}>About</Link></li>
                <li><Link to={"/contact"}>Contact</Link></li>
            </ul>
        </nav>
    )
}