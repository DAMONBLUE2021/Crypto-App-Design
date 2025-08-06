import React from 'react'
import Link from 'next/link'
import { Cormorant_Garamond } from 'next/font/google'
import styles from "./Navbar.module.css"
import logo from "../../../public/logo.png"
import Image from 'next/image'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-cormorant',
});

const Navbar = () => {
  return (
    <nav className='bg-white shadow-md'>
      <div className="max-w-screen-2xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* LOGO + BRAND */}
        <div className="flex items-center space-x-3">
          <Link href="/">
            <Image src={logo} alt="Ocampos Logo" width={40} height={40} className="object-contain cursor-pointer" />
          </Link>
          <h1 className={`${cormorant.className} text-2xl md:text-3xl font-semibold tracking-wide text-gray-900 cursor-pointer`}>
            Ocampos
          </h1>
        </div>
        {/* LINKS */}
        <div className="hidden md:flex space-x-15">
          <Link href="#home" className="text-black font-medium hover:font-semibold hover:text-blue-600 transition duration-200">Home</Link>
          <Link href="#about" className="text-black font-medium hover:font-semibold hover:text-blue-600 transition duration-200">About Us</Link>
          <Link href="#features" className="text-black font-medium hover:font-semibold hover:text-blue-600 transition duration-200">Features</Link>
          <Link href="#use-case" className="text-black font-medium hover:font-semibold hover:text-blue-600 transition duration-200">Use-Cases</Link>
          <Link href="#security" className="text-black font-medium hover:font-semibold hover:text-blue-600 transition duration-200">Security</Link>
          <Link href="#testimonials" className="text-black font-medium hover:font-semibold hover:text-blue-600 transition duration-200">Testimonials</Link>
        </div>
        {/* BUTTON */}
        <button className={styles.glossy_button}>
          Connect Wallet
        </button>
      </div>
    </nav>
  )
}

export default Navbar
