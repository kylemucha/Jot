import "./Sidebar.css"
import favicon from "../../favicon.svg"

export default function Sidebar() {
  return(
    <main className="sidebar-layout">
      <a href=""><img src={favicon}/></a>
      <p>Sidebar</p>
      <p>test</p>
    </main>
  )
}