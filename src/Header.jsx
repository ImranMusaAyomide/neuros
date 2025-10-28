import React from 'react'
import './Header.css'
import Logo from './assets/neurox-logo.svg'

const Header = () => {
  return (
    <section className='bg-container'>
      <div className='logo-place'>
        <img src={Logo} alt="" />
      </div>
      <div className='links'>
        <a href='#'>Features</a>
        <a href='#'>Pricing</a>
        <a href='#'>Blocks</a>
        <a href='#'>Slacks</a>
        <a href='#'>Docs</a>
      </div>
      <div className='btn'>
        <button className='btn1'>Get started </button>
      </div>
    </section>
  )
}

export default Header
