import React from 'react';
import Image from 'next/image';
import Dianne from '../../../public/Dianne-Russell.jpg';
import Kevin from '../../../public/Kevin.jpg';

const Testimonials = () => {
  return (
    <section id="testimonials" className="px-4 py-20 max-w-7xl mx-auto">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-semibold text-black">
          What Our <span className="text-gray-500">Users Say</span>
        </h1>
        <p className="text-lg mt-4 text-gray-600 leading-relaxed">
          Real stories from real traders who trust Ocampos to manage their <br />
          crypto with speed, clarity, and confidence.
        </p>
      </div>

      {/* Content */}
      <div className="flex flex-col lg:flex-row gap-10 items-start">
        {/* Left: Video Section */}
        <div className="relative w-full lg:w-[35%] h-[485px] rounded-xl overflow-hidden bg-black">
        <video
          src="/crypvid.mp4"
          autoPlay
          loop
          muted
          className="w-full h-full rounded-xl object-contain"
        />
        </div>


        {/* Right: Testimonials */}
        <div className="flex flex-col gap-8 w-full lg:w-[65%]">
          {/* Testimonial 1 */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-3">Global Freelancer</h3>
            <p className="text-gray-600 mb-4">
              Managing earnings across three different currencies used to be a complicated and
              time-consuming process juggling exchange rates, platforms & delays until I switched to
              Ocampos, where cross-border transfers, multi-asset tracking, and real-time conversion.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Image
                  src={Dianne}
                  alt="Dianne Russell"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <div className="font-medium">Dianne Russell</div>
                  <div className="text-sm text-gray-500">Freelance UX Designer</div>
                </div>
              </div>
              <div className="text-yellow-400 text-lg">★★★★★</div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-3">First-Time Crypto Investor</h3>
            <p className="text-gray-600 mb-4">
              I was initially intimidated by the complexity of crypto trading — the charts, wallets,
              and unfamiliar terminology — but Ocampos made the entire experience so intuitive and
              approachable that I was able to understand the basics quickly, build confidence, and
              grow my portfolio significantly.
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Image
                  src={Kevin}
                  alt="Kevin Zhao"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <div className="font-medium">Kevin Zhao</div>
                  <div className="text-sm text-gray-500">Junior Investor</div>
                </div>
              </div>
              <div className="text-yellow-400 text-lg">★★★★★</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
