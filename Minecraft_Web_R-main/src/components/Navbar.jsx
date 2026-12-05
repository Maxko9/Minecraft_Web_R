import { Link } from 'react-router-dom';
import './Navbar.css';


export default function Navbar() {
    return (
        <header class="navbar">
        <nav>
            <Link to="/"> Crossroads</Link>
            <Link to="/history"> Historie</Link>
            <Link to="/skins"> Skiny</Link>
            <Link to="/backgrounds"> Pozadí</Link>
        </nav>
        {/* Minecraft XP bar na spodní hraně navbaru */}
         <div className="mc-xp-bar" aria-hidden="true">
         <div className="mc-xp-fill" style={{ width: '100%' }} />
         <div className="mc-xp-segments" />
         </div>
        </header>
    );
}