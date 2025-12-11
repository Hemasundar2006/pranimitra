import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, MapPin, AlertTriangle } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
         {/* Decorative circle */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-green-600 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-yellow-500 opacity-20 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto flex flex-col items-center text-center z-10">
          {/* <div className="inline-block px-4 py-1 mb-6 rounded-full bg-green-800/50 border border-green-500 text-green-100 text-sm font-semibold tracking-wide uppercase">
            Prani Mitra
          </div> */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Bridging the Gap Between <br/>Villages and Veterinary Care
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl text-green-100 font-light">
            Expert agricultural and veterinary advice is just a phone call away. 
            Empowering farmers with instant AI-driven support.
          </p>
          <Link 
            to="/services" 
            className="bg-yellow-500 hover:bg-yellow-400 text-green-900 font-bold text-lg py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-xl flex items-center gap-2 group"
          >
            Explore Free Services <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Why We Exist</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Villages often lack immediate access to qualified veterinarians, leading to preventable loss of livestock and uncertainty in farming.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-6 mx-auto text-red-600">
                <Activity size={28} />
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-stone-800">Scarcity of Vets</h3>
              <p className="text-stone-600 text-center leading-relaxed">
                Rural areas have a severe shortage of veterinary professionals, making emergency care difficult and often impossible to access in time.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mb-6 mx-auto text-orange-600">
                 <MapPin size={28} />
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-stone-800">Distance & Cost</h3>
              <p className="text-stone-600 text-center leading-relaxed">
                Transporting sick animals to cities is prohibitively expensive and physically stressful for both the farmer and the suffering animal.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mb-6 mx-auto text-yellow-600">
                <AlertTriangle size={28} />
              </div>
              <h3 className="text-xl font-bold text-center mb-3 text-stone-800">Lack of Info</h3>
              <p className="text-stone-600 text-center leading-relaxed">
                Farmers often struggle without timely advice on crop diseases, weather alerts, and government subsidies, affecting their livelihoods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-green-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-sm font-bold tracking-widest text-green-300 uppercase mb-4">Our Mission</h2>
          <p className="text-3xl md:text-5xl font-serif font-medium leading-tight">
            "Ensuring no animal suffers due to lack of care."
          </p>
          <div className="mt-8 w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;
