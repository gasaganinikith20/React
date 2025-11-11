import React from 'react'
import {Link} from 'react-router-dom'



const Navbar = () => {
  return (
    <div>
        
        <ul>
            <li><Link to ='/Lin/Home'>Home</Link></li>
            <li><Link to ='/Lin/About'>About</Link></li>
            <li><Link to ='/Lin/Contact'>Contact</Link></li>
        </ul>
        
        
    </div>
  )
}

export default Navbar
