import Image from 'next/image'
import React from 'react'
import cryptopipeline from '../../../public/cryptopipepline.png'

const Crypto = () => {
  return (
    <section id="security">
      <div className="w-full px-4 py-16 bg-white flex flex-col items-center text-center">
      
      {/* Heading + Description */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-semibold text-black">
          Process Users <span className="text-gray-500">to Wallet</span>
        </h1>
        <p className="text-lg mt-4 text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Track how your crypto moves from personal input to secure blockchain<br />
          routing, all the way to designated hot or cold wallet destinations
        </p>
      </div>

      {/* Image Box */}
      <div className="w-full max-w-7xl h-[400px] mx-auto rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.08)]">
        <Image
          src={cryptopipeline}
          alt="Crypto Flow Diagram"
          className="w-full h-full object-cover"
          priority
        />
      </div>
    </div>
    </section>
    
  )
}

export default Crypto
