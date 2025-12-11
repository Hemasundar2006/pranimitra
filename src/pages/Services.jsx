import React from 'react';
import { Sprout, Stethoscope, Landmark, CloudSun } from 'lucide-react';

const Services = () => {
    const services = [
        {
          id: 1,
          title: "Farming Advice",
          description: "Get expert guidance on crop selection, fertilizer usage, and pest control to maximize your yield.",
          icon: Sprout,
          color: "text-green-600",
          bgColor: "bg-green-100"
        },
        {
          id: 2,
          title: "Animal Health",
          description: "Instant symptom checker and care advice for cattle, poultry, and pets. Connect with vets for emergencies.",
          icon: Stethoscope,
          color: "text-blue-600",
          bgColor: "bg-blue-100"
        },
        {
          id: 3,
          title: "Govt Schemes",
          description: "Stay updated on the latest government subsidies, insurance plans, and beneficiary schemes for farmers.",
          icon: Landmark,
          color: "text-purple-600",
          bgColor: "bg-purple-100"
        },
        {
          id: 4,
          title: "Weather Updates",
          description: "Receive real-time regional weather forecasts and severe weather alerts to plan your farming activities.",
          icon: CloudSun,
          color: "text-orange-500",
          bgColor: "bg-orange-100"
        }
    ];

  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Our Services</h1>
          <p className="text-xl text-stone-600 max-w-2xl mx-auto">
            Comprehensive support for your agricultural and veterinary needs. 
            <span className="font-bold text-green-700 block mt-2">All services are 100% Free.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
                <div key={service.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-stone-100 flex flex-col md:flex-row">
                    <div className={`${service.bgColor} p-8 flex items-center justify-center md:w-1/3`}>
                        <service.icon size={48} className={service.color} />
                    </div>
                    <div className="p-8 md:w-2/3">
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
                        <p className="text-stone-600 mb-4 leading-relaxed">
                            {service.description}
                        </p>
                        <button className="text-green-700 font-semibold hover:text-green-900 flex items-center gap-1 group">
                            Learn more <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
