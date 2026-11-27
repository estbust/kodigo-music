import { Link, NavLink } from "react-router-dom"
import Icon from "./Icon"

export default function Navbar() {
  return <header className="topbar"><div className="bar-inner">
    <Link to="/" className="brand" aria-label="Kodigo Music, inicio"><i><Icon name="wave" size={25} /></i><span>kodigo<b>music</b></span></Link>
    <nav aria-label="Navegación principal">
      <NavLink to="/" end><Icon name="home" size={17} />Inicio</NavLink>
      <NavLink to="/biblioteca"><Icon name="library" size={17} />Biblioteca</NavLink>
    </nav>
    <Link className="add-link" to="/agregar"><Icon name="plus" size={18} /><span>Agregar canción</span></Link>
  </div></header>
}
