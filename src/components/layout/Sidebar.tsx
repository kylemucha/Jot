import "./Sidebar.css"
import favicon from "../../favicon.svg"

export default function Sidebar() {
  return(
    <main className="sidebar-layout">
      <img src={favicon}/>
      <p>Sidebar</p>
      <p>test</p>
    </main>
  )
}