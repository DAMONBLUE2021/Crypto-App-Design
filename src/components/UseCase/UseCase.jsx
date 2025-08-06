import React from "react";
import Image from "next/image";
import walletImg from "../../../public/wallet-guy.png";

const UseCase = () => {
  return (
    <section id="use-case" className="w-full bg-white py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Centered Heading and Description */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold text-black">
            Built for <span className="text-gray-500">Every Case</span>
          </h1>
          <p className="text-lg mt-4 text-gray-600 leading-relaxed">
            From casual trading to institutional needs, Ocampos adapts to real-<br />
            world scenarios with secure and scalable solutions.
          </p>
        </div>

        {/* Main Content Box */}
        <div className="bg-[#fafafa] rounded-[28px] shadow-md p-8 md:p-12 flex flex-col lg:flex-row gap-10">
          {/* Left Section */}
          <div className="flex-1">
            <h2 className="text-4xl font-semibold mb-3">Transfer Your Assets</h2>
            <p className="text-gray-600 text-1xl mb-6">
              Send crypto safely to any address. Just<br/>
              choose your coin, scan or paste the address,<br/>
              and confirm the transfer.
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-3 mb-6">
              <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-lg text-gray-600 hover:bg-gray-100">
                &lt;
              </button>
              <button className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-lg">
                &gt;
              </button>
            </div>

            {/* Total Cases */}
            <div className="flex justify-between items-center text-sm text-gray-500 mt-65 mb-2">
              <p>Total Cases</p>
              <p>(2/4)</p>
            </div>
            <div className="h-1 w-full bg-gray-300 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-black" />
            </div>
          </div>

          {/* Right Section with Image & Overlays */}
          <div className="w-full lg:max-w-[500px] relative mx-auto">
            <div className="rounded-[28px] overflow-hidden relative shadow-md h-[500px] w-base">
                <Image
                src={walletImg}
                alt="Wallet"
                className="w-full h-full object-cover object-[center_70%]"
                />

                {/* Top Overlay - Centered over face, larger */}
                <div className="absolute top-[30%] left-1/2 transform -translate-x-1/2 text-center">
                <h2 className="text-white text-3xl font-bold">Wallet Address</h2>
                <p className="text-gray-300 text-2xl font-medium">Per Your Coins</p>
                </div>

                {/* Bottom Mini Container (narrower) */}
                <div className="absolute bottom-[20%] left-1/2 transform -translate-x-1/2 w-[85%] sm:w-[70%] md:w-[60%] bg-white rounded-2xl p-4 shadow-lg">
                <h3 className="text-base font-semibold text-gray-900 mb-1">Your Detail Wallet</h3>
                <p className="text-xs text-gray-500 mb-3">
                    Exchange will be process when you send your coin
                </p>
                <div className="flex items-center justify-between bg-gray-100 p-3 rounded-xl">
                    <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                        ⓟ
                    </div>
                    <div className="flex flex-col text-[12px]">
                        <span className="text-gray-500">Polygon (POL) Address</span>
                        <span className="font-mono truncate w-40">0x329CdCBBD82c934fe3...</span>
                    </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-700">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16h8M8 12h8m-7-4h7M4 6h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z" />
                    </svg>
                    </button>
                </div>
                </div>
            </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default UseCase;
