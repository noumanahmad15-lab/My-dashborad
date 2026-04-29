import { Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar'
import Home from "./Home";
import Profile from "./Components/Profile";
import Users from "./Components/Users";
import Products from "./Components/Products";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}>
        
        <Route path="Profile" element={<Profile />} />
        <Route path="Users" element={<Users />} />
        <Route path="Control Panel" element={<div>Control Panel</div>} />
        <Route path="Products" element={<Products />} />
        <Route path="Tasks" element={<div>Tasks</div>} />
        <Route path="Logs" element={<div>Logs</div>} />
        <Route path="Group Chats" element={<div>Group Chats</div>} />
        <Route path="Reports" element={<div>Reports</div>} />
      </Route>
    </Routes>
  );
}

export default App;