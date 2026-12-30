import "./App.css";
import { Routes, Route} from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";

import Overview from "./pages/Overview"
import Notes from "./pages/Notes"
import Tasks from "./pages/Tasks"
import Pinned from "./pages/Pinned"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Overview />}/>
        <Route path="notes" element={<Notes />}/>
        <Route path="tasks" element={<Tasks />}/>
        <Route path="pinned" element={<Pinned />}/>
      </Route>
    </Routes>
  );
}
