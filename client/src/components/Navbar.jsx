import React, { useState } from 'react';
import { assets, menuLinks } from '../assets/assets';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({ setShowLogin }) => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div
  className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 
  border-b borderColor relative transition-all ${
    location.pathname === '/' ? 'bg-light' : 'bg-white'
  }`}
>
  {/* Logo */}
  <Link to='/'>
    <img src={assets.logo} alt='logo' className='h-8' />
  </Link>

  {/* Desktop Menu */}
  <div className="hidden sm:flex items-center gap-6">
    {menuLinks.map((link) => (
      <Link key={link.name} to={link.path} className="hover:text-primary">
        {link.name}
      </Link>
    ))}

    {/* Search */}
    <div className='flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56'>
      <input
        type="text"
        className='py-1.5 w-full bg-transparent outline-none placeholder-gray-500'
        placeholder='Search products'
      />
      <img src={assets.search_icon} alt="search" />
    </div>

    {/* Buttons */}
    <div className='flex items-center gap-4'>
      <button onClick={() => navigate('/owner')} className='cursor-pointer'>
        Dashboard
      </button>
      <button
        onClick={() => setShowLogin(true)}
        className='cursor-pointer px-4 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg'
      >
        Login
      </button>
    </div>
  </div>

  {/* Mobile Menu Toggle Button */}
  <button
    className='sm:hidden cursor-pointer'
    aria-label='Menu'
    onClick={() => setOpen(!open)}
  >
    <img
      src={open ? assets.close_icon : assets.menu_icon}
      alt='menu'
    />
  </button>

  {/* Mobile Menu (only on small screens) */}
  {open && (
    <div
      className={`sm:hidden fixed top-16 left-0 w-full h-screen bg-white flex flex-col items-start gap-6 p-6 z-50`}
    >
      {menuLinks.map((link) => (
        <Link key={link.name} to={link.path} onClick={() => setOpen(false)}>
          {link.name}
        </Link>
      ))}

      <div className='flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56'>
        <input
          type="text"
          className='py-1.5 w-full bg-transparent outline-none placeholder-gray-500'
          placeholder='Search products'
        />
        <img src={assets.search_icon} alt="search" />
      </div>

      <div className='flex flex-col gap-4'>
        <button onClick={() => navigate('/owner')}>Dashboard</button>
        <button
          onClick={() => setShowLogin(true)}
          className='px-4 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg'
        >
          Login
        </button>
      </div>
    </div>
  )}
</div>

  );
};

export default Navbar;
