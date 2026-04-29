import Navber from './Components/Navbar'
import Sidebar from './Components/Sidebar'
import { Outlet } from "react-router-dom";



function Home() {
  return (
    <div className='bg-blue-50'>
      <Navber />

      <div className="flex">
        <Sidebar className="w-64" />

        <div className="flex-1 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
export default Home;