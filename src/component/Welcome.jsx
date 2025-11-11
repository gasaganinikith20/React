import React from 'react'
import { Link } from "react-router-dom"


const Welcome = () => {
  return (
    <div className='Welcome'>
      <h1>Welcome To Your Page</h1>
      <Link to="/Lin"><button>Get Started</button></Link>
    </div>
  )
}

export default Welcome
