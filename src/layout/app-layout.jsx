import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header.jsx'
import {  Linkedin, LinkedinIcon, MailIcon, Youtube } from 'lucide-react'


const socialLinks = [
  { herf: "https://linkedin.com", icon: <LinkedinIcon />},
  { herf: "https://youtube.com", icon: <Youtube />},
  { herf: "https://gmail.com", icon: <MailIcon/>}
]


const AppLayout = () => {
  return (
    <div> 
        <div className='grid-background'></div>
        <main className='min-h-screen width: 100% margin-right: auto margin-left: auto padding-right: 2rem padding-left: 2rem '>
          <Header />
          <Outlet />
        </main>
        <div className='h-30 flex items-center justify-between bg-gray-800 mt-10 '>
            <div className=" container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row ">  
              <p className='text-left text-sm'>
                 &copy; Nova2025; All Right Reserved
              </p>
              <div className='flex justify-center gap-5 md:justify-start'>
                {socialLinks.map((link, index) => (
                  <a key={index}
                    herf={link.herf}
                    className='text-[#a3a2a2] transition-colors hover:text-white duration-500 ease-in-out'
                    >
                      {link.icon}
                  </a>
                ))}
              </div>
              <a href="#privacy-policy"
        className='text-[#a3a2a2] text-center text-medium font-light md:text-right transition-colors hover:underline hover:text-white'>
          Privacy Policy
        </a>
            </div>
        </div>
    </div>
  )
}

export default AppLayout;