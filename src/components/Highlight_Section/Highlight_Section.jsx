import React from "react";
import Image from "next/image";
import dex from "../../../public/blue.png";
import eth from "../../../public/black.png";
import btc from "../../../public/yellow.png";
import laptop from "../../../public/laptop.png";

const Highlight_Section = () => {
  return (
    <section id="about" className="py-20 bg-white text-center px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-black mb-6">
          Seamless crypto transactions powered<br />
          by our cutting edge
          {/* Inline icon cluster */}
          <span className="inline-flex items-center -space-x-8 align-middle">
            <Image
              src={dex} // MATIC or your first icon
              alt="DEX"
              width={64}
              height={64}
              className="size-16 object-cover rounded-full ring-4 hover:-translate-y-3.5 transition-transform"
            />
            <Image
              src={eth} // SOL or your second icon
              alt="ETH"
              width={64}
              height={64}
              className="size-16 object-cover rounded-full ring-4 z-30 hover:-translate-y-3.5 transition-transform"
            />
            <Image
              src={btc} // BTC – topmost
              alt="BTC"
              width={64}
              height={64}
              className="size-16 object-cover rounded-full ring-4 z-40 hover:-translate-y-3.5 transition-transform"
            />
          </span>
          exchange engine <br />
          that ensures <span className="font-bold">fast execution</span>,
          <span className="text-gray-400 font-normal">
            {" "}flexible trading <br/>options and{" "}
          </span>
          {/* Inline laptop image */}
          <span className="relative inline-block w-[100px] h-[0px] align-middle">
          <Image
            src={laptop}
            alt="platform preview"
            width={100}
            height={100}
            unoptimized
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-115"
          />
        </span>{" "}
          <span className="text-gray-400 font-normal">
            intuitive design, all in one<br />secure platform.
          </span>
        </h2>
      </div>
    </section>
  );
};

export default Highlight_Section;
