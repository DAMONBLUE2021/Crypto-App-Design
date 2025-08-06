import React from 'react';
import Image from 'next/image';
import settings from '../../../public/settings.png';
import home from '../../../public/home.png';
import wallet from '../../../public/wallet.png';
import pie from '../../../public/pie-chart.png';
import dashboard from '../../../public/dashboard.png';

const Features = () => {
  const features = [
    {
      icon: settings,
      label: 'Configuration',
      bgClass: 'bg-gray-100 hover:bg-gray-200',
      textClass: 'text-gray-500',
    },
    {
      icon: home,
      label: 'Overview',
      bgClass: 'bg-blue-100 hover:bg-blue-200',
      textClass: 'text-blue-500',
    },
    {
      icon: wallet,
      label: 'My Wallet',
      bgClass: 'bg-yellow-100 hover:bg-yellow-200',
      textClass: 'text-yellow-500',
    },
    {
      icon: pie,
      label: 'Analyst',
      bgClass: 'bg-green-100 hover:bg-green-200',
      textClass: 'text-green-500',
    },
  ];

  return (
    <section id="features" className="bg-white py-20 px-4 -mt-10">
      {/* Heading */}
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-semibold mb-4">
          Powerful Features <span className="text-gray-400 font-normal">You Need</span>
        </h2>
        <p className="text-gray-500 text-base md:text-lg">
          Explore the essential tools & innovations that make Ocampos a trusted platform<br />
          for secure trading, portfolio tracking, and asset management.
        </p>
      </div>

      {/* Icons Row */}
      <div className="flex justify-center flex-wrap gap-6 mt-10">
        {features.map(({ icon, label, bgClass, textClass }) => (
          <div
            key={label}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl shadow transition ${bgClass}`}
          >
            <Image src={icon} alt={label} width={24} height={24} />
            <span className={`font-medium ${textClass}`}>{label}</span>
          </div>
        ))}
      </div>

      {/* Overview Section */}
      <div className="mt-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 h-[500px] bg-gray-50 rounded-3xl shadow-inner overflow-hidden">
        {/* Left: Dashboard Image pinned bottom-left */}
        <div className="relative w-full h-full">
          <Image
            src={dashboard}
            alt="Dashboard Overview"
            fill
            className="object-contain object-left-bottom"
          />
        </div>

        {/* Right: Text Content */}
        <div className="flex flex-col justify-center px-10">
          <h3 className="text-4xl md:text-5xl font-semibold mb-4">Our Overview</h3>
          <p className="text-gray-500 text-base leading-relaxed">
            Track your portfolio, manage<br />
            trades, and monitor insights with<br />
            real-time analytics and intuitive<br />
            dashboards.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
