import Image from "next/image";
import bitcoin from "../../../public/bitcoin.png";
import bitcoin2 from "../../../public/bitcoin2.png";
import forward from "../../../public/black_for.png";
import boxes from "../../../public/box.png";
import coverimg from "../../../public/cover_img.png";
import ethereum from "../../../public/ethereum.png";
import playIcon from "../../../public/play-16.png";
import swap from "../../../public/swap.png";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section id="home" className="w-full bg-white pt-0">
      <div className="max-w-screen-2xl mx-auto px-6 flex flex-col md:flex-row gap-6 h-[90vh]">
        {/* Left Section */}
        <div className="flex-1 rounded-3xl bg-[#f6f6f6] relative overflow-hidden h-full">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-repeat"
            style={{
              backgroundImage: `url(${boxes.src})`,
              backgroundSize: "850px 850px",
              opacity: 0.7,
              zIndex: 0,
            }}
          />
          {/* Content */}
          <div className="p-10 flex flex-col justify-center items-center h-full text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-sm font-medium rounded-full shadow-sm w-fit mb-6">
              <Image src={bitcoin} alt="Silver Bitcoin" width={20} height={20} />
              <span>BEST EXCHANGE PLATFORM</span>
            </div>
            <h1 className="text-[42px] md:text-[64px] font-semibold text-gray-400 leading-tight mb-1">
              Hi, Let's Trade
            </h1>
            <h1 className="text-[48px] md:text-[72px] font-semibold text-black leading-tight mb-2">
              Crypto Confidently With Ocampos
            </h1>
            <p className="text-base md:text-lg text-gray-500 mt-6 max-w-xl">
              The fastest and safest way to buy, sell, and manage your digital assets easily in one platform
            </p>
            <div className="mt-8 flex items-center gap-4 flex-wrap justify-center">
              <button className={styles.glossy_button_blue}>Get Started</button>
              <button className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full text-sm font-medium shadow-md hover:bg-gray-200 transition">
                <Image src={playIcon} alt="Play" width={16} height={16} />
                Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center w-full max-w-md bg-white rounded-full shadow-inner px-4 py-2">
              <input
                type="email"
                placeholder="Enter your email and subscribe..."
                className="flex-1 bg-transparent outline-none text-1xl text-gray-700 placeholder-gray-400"
              />
              <button className="p-0 border-none bg-transparent w-auto h-auto flex items-center justify-center">
                <Image src={forward} alt="Forward" width={40} height={40} />
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Started get information & secure crypto exchange
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col w-full md:w-[40%] gap-6 h-full">
          {/* Card Background */}
          <div
            className="flex-1 rounded-3xl shadow-sm bg-[#e0dfff] relative overflow-hidden"
            style={{
              backgroundImage: `url(${coverimg.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center 95%",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Converter Box */}
            <div className="absolute top-1/2 left-1/2 w-[90%] max-w-sm -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="relative z-10 bg-white rounded-xl overflow-hidden">
                {/* Background rectangle outlines */}
                <div className="absolute inset-0 flex flex-col justify-between z-0 pointer-events-none px-4 py-6">
                  <div className="h-[80px] rounded-xl border border-white/30 backdrop-blur-md bg-white/10"></div>
                  <div className="h-[80px] rounded-xl border border-white/30 backdrop-blur-md bg-white/10"></div>
                </div>

                {/* Converter content */}
                <div className="relative z-10 bg-white rounded-xl shadow-lg overflow-hidden">
                  {/* BTC Card */}
                  <div className="bg-[#f7f9ff] p-4">
                    <p className="text-sm text-gray-500 mb-1">You Pay</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Image src={bitcoin2} alt="BTC" width={20} height={20} />
                        <span className="font-medium">Bitcoin (BTC)</span>
                      </div>
                      <span className="font-semibold">0.0123 BTC</span>
                    </div>
                  </div>

                  {/* ETH Card */}
                  <div className="bg-[#f9f7f6] p-4">
                    <p className="text-sm text-gray-500 mb-1">Will Receive</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Image src={ethereum} alt="ETH" width={20} height={20} />
                        <span className="font-medium">Ethereum (ETH)</span>
                      </div>
                      <span className="font-semibold">$1,348.88</span>
                    </div>
                  </div>
                </div>

                {/* Swap Icon */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="w-10 h-10 rounded-full bg-[#f1f1f1] flex items-center justify-center shadow-md border border-gray-300">
                    <Image
                      src={swap} // or just "/swap.png" if it's directly in /public
                      alt="Swap"
                      width={20}
                      height={20}
                      className="w-8 h-8"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lower Right Hero */}
          {/* Lower Right Hero with Glare and Text */}
<div className="h-[150px] rounded-3xl relative overflow-hidden bg-gradient-to-tr from-black via-[#101010] to-black">
  {/* Glare effect */}
  <div className="absolute inset-0">
    <div className="absolute top-0 left-0 w-full h-full bg-white/10 blur-2xl opacity-30 rounded-3xl pointer-events-none" />
    <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-white/20 rounded-full blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
  </div>

  {/* Stats Content */}
  <div className="relative z-10 flex justify-around items-center h-full text-white text-center px-10">
    <div>
      <h3 className="text-5xl font-semibold">925K</h3>
      <p className="text-base text-gray-300">Total users at Ocampos</p>
    </div>
    <div className="w-px h-20 bg-white/20 "></div>
    <div>
      <h3 className="text-5xl font-semibold">$8,720M</h3>
      <p className="text-base text-gray-300">Total volume transaction</p>
    </div>
    </div>
  </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
