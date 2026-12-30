import "./Sidebar.css"
import favicon from "../../favicon.svg"

export default function Sidebar() {
  return(
    <main className="sidebar-layout">
      <a href=""><img src={favicon}/></a>
      <p>Overview</p>
      <p>All Notes</p>
    </main>
  )
}