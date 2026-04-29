import React from 'react'
import profile from '../assets/profile-svgrepo-com.svg'
const Navbar = () => {
  return (
    <div>
<nav className='fixed top-0 z-50 bg-blue-950 w-full h-16 flex items-center justify-between px-8 text-white'>
    <div className='flex gap-10'>
    <div className='text-lg font-bold'>My Dashboard</div>
     <div className='bg-white text-black rounded-md w-100 p-3  py-1.5' >
     <input type="text"
        placeholder='Search...'
        className="outline-none focus:outline-none focus:ring-0"

     />
     
     </div>
</div>
<img src={profile} alt="icon"
className='h-10 w-10'
/>


</nav>



    </div>
  )
}

export default Navbar;