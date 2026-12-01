import React from 'react'
import darkLogo from '../../../src/assets/darkLogo.png';
import lightLogo from '../../../src/assets/lightLogo.png';
import { NavLink, useNavigate } from 'react-router-dom';
import { IoSunny } from 'react-icons/io5';
import { FaMoon } from 'react-icons/fa';


const Navbar = ({ theme, toggleTheme }) => {
    const router = useNavigate();
    const logo = theme === "light" ? lightLogo : darkLogo;
    return (
        <div className='md:px-10 bg-muted px-5 p-2 border border-border-theme/30 shadow shadow-black/30 md:w-7/12 w-[95%] mx-auto mt-6 rounded-full flex justify-between md:gap-5'>
           <div className='w-1/4'>
                <img src={logo} alt='Logo' className='w-32 h-8'/>
           </div>
           <div className='w-1/2 flex justify-evenly items-center'>
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive
                            ? "border-b-brand-300 text-brand-300 border-b-2 pb-2 font-bold"
                            : "pb-1"
                    }
                >
                    My Dashboard
                </NavLink>

                <NavLink
                    to="/expense-list"
                    className={({ isActive }) =>
                        isActive
                            ? "border-b-brand-300 text-brand-300 border-b-2 pb-2 font-bold"
                            : "pb-1"
                    }
                >
                    My Expense
                </NavLink>
            </div>
            <div className='w-1/4 flex justify-center items-center'>
                <button
                    onClick={toggleTheme}
                    className='cursor-pointer'
                >
                    {theme === "light" ? <FaMoon className='text-brand-300' size={18}/> : <IoSunny className='text-brand-300' size={20}/>}
                </button>
            </div>
        </div>
    )
}

export default Navbar