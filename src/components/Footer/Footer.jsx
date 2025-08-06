import React from 'react';
import Image from 'next/image';
import playIcon from '../../../public/play-16.png';
import { FaInstagram, FaLinkedinIn, FaXTwitter, FaFacebookF } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-white px-6 md:px-12 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-20">
          {/* Description + Icons */}
          <div className="flex flex-col gap-6 max-w-md">
            <p className="text-gray-600 text-lg leading-relaxed">
              Built for traders, holders, and the institutions. <br />
              <span className="text-black font-medium">Ocampos</span> empowering secure and scalable digital finance.
            </p>
            <div className="flex items-center gap-4 text-xl text-gray-800">
              <FaInstagram className="hover:text-black cursor-pointer" />
              <FaLinkedinIn className="hover:text-black cursor-pointer" />
              <FaXTwitter className="hover:text-black cursor-pointer" />
              <FaFacebookF className="hover:text-black cursor-pointer" />
            </div>
          </div>

          {/* Heading + Buttons */}
          <div className="flex flex-col items-start gap-6 max-w-xl">
            <h1 className="text-4xl md:text-5xl font-semibold text-black leading-tight">
              Start your crypto journey <br />
              with fast, secure <span className="text-gray-400">& intuitive tools <br /> for every level of trader</span>
            </h1>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 transition rounded-full font-medium shadow-lg">
                Get Started
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full text-sm font-medium shadow-md hover:bg-gray-200 transition">
                <Image src={playIcon} alt="Play" width={16} height={16} />
                Watch Demo
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-12 border-gray-300" />

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-100">
          {/* Address + Contact */}
          <div className="max-w-md flex flex-col gap-4">
            <h2 className="text-base md:text-lg font-medium text-gray-800 leading-relaxed">
              Room 8, CDC, Rahul Navaneeth,<br />
              Two rooms next to Prasinna Ma’am,<br />
              Chennai Institute of Technology, 600069
            </h2>
            <button className="inline-block px-5 py-2 border border-gray-400 rounded-full hover:bg-gray-100 text-sm font-medium">
              Contact Us
            </button>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 flex-1 text-[15px]">
            <div>
              <h3 className="font-semibold mb-3 text-gray-800 text-base">Navigation</h3>
              <ul className="space-y-2 text-gray-600">
                <li>Home</li>
                <li>About Us</li>
                <li>Use-Cases</li>
                <li>Security</li>
                <li>Testimonials</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-gray-800 text-base">Features</h3>
              <ul className="space-y-2 text-gray-600">
                <li>Overview</li>
                <li>My Wallet</li>
                <li>Analyst</li>
                <li>Configuration</li>
                <li>Others</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-gray-800 text-base">Support</h3>
              <ul className="space-y-2 text-gray-600">
                <li>FAQ</li>
                <li>Articles</li>
                <li>Community</li>
                <li>Help Center</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 text-sm text-gray-500 text-left">
          ©2025 Ocampos. All Rights Reserved | <span className="underline">Terms of Use</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
