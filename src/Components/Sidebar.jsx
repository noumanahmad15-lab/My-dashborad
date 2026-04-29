import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-60 h-200 bg-blue-900 text-white p-4  fixed top-16">
      <ul className="space-y-5 ml-10 font-semibold">
       
        <li><Link to="/Profile">Profile</Link></li>
        <li><Link to="/Users">Users</Link></li>
        <li><Link to="/Control Panel">Control Panel</Link></li>
        <li><Link to="/Products">Products</Link></li>
        <li><Link to="/Tasks">Tasks</Link></li>
        <li><Link to="/Logs">Logs</Link></li>
        <li><Link to="/Group Chats">Group Chats</Link></li>
        <li><Link to="/Reports">Reports</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;