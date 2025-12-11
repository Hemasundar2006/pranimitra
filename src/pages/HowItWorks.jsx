import React from 'react';
import { Phone, Globe, MousePointer, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "Dial Toll-Free Number",
      description: "Call our dedicated support line 1800-123-4567 from any mobile or landline. It's completely free.",
      icon: Phone,
      bgColor: "bg-blue-500"
    },
    {
      id: 2,
      title: "Select Language",
      description: "Choose your preferred language for better communication. We support Hindi, Telugu, and English.",
      icon: Globe,
      bgColor: "bg-purple-500"
    },
    {
      id: 3,
      title: "Choose Service",
      description: "Select from our options: 1 for Farming, 2 for Animal Health, 3 for Schemes, 4 for Weather.",
      icon: MousePointer,
      bgColor: "bg-orange-500"
    },
    {
      id: 4,
      title: "Get Expert Answers",
      description: "Our AI Expert or volunteer will provide instant, accurate solutions to your queries.",
      icon: CheckCircle,
      bgColor: "bg-green-600"
    }
  ];

  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-green-800 mb-4">How It Works</h1>
          <p className="text-xl text-stone-600">Get help in 4 simple steps</p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 transform -translate-y-1/2 z-0"></div>

          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="relative group">
                <div className="bg-white p-6 rounded-xl shadow-lg border border-stone-100 flex flex-col items-center text-center h-full transition-transform transform group-hover:-translate-y-2">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 text-white text-2xl font-bold shadow-md ${step.bgColor}`}>
                    <step.icon size={28} />
                  </div>
                  
                  <div className="absolute top-0 right-0 bg-yellow-400 text-green-900 font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg text-sm">
                    Step {step.id}
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-green-100 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold text-green-800 mb-2">Ready to get started?</h3>
            <p className="text-green-700">Save our number in your phonebook today.</p>
          </div>
          <a href="tel:18001234567" className="bg-green-700 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-colors flex items-center gap-2">
            <Phone size={20} /> Call 1800-123-4567
          </a>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
