import { Link } from "react-router-dom"
import Icon from "./Icon"
export default function SessionCard({ session, count }) {
  return <Link to={"/sesion/" + session.id} className="session-card">
    <div className="cover"><img src={"./covers/" + session.id + ".webp"} alt="" width="400" height="400" /><span className="cover-disc"><Icon name="disc" size={17} /></span></div>
    <h3>{session.title}</h3><p>{session.genre}<span>·</span>{count} pistas</p>
  </Link>
}
