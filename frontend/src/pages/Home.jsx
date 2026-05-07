import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { UPLOAD_URL } from '../utils/api';
import { HiOutlineSparkles } from 'react-icons/hi';
import PropertyCard from '../components/PropertyCard';

const Home = () => {
  const navigate = useNavigate();
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [heroConfig, setHeroConfig] = useState(null);

  useEffect(() => {
    // Fetch a few default properties for the carousel
    api.get('/properties?limit=6')
      .then(res => setFeaturedProperties(res.data.properties || []))
      .catch(err => console.error(err));

    // Fetch dynamic hero images
    api.get('/hero')
      .then(res => setHeroConfig(res.data))
      .catch(err => console.error('Error fetching hero content:', err));
  }, []);

  const handlePropertyClick = (id) => {
    navigate(`/property/${id}`);
  };

  // Safe fallbacks with locally generated premium assets
  const fallbacks = [
    { imageUrl: '/images/hero_1.png', title: 'Premium Collection' },
    { imageUrl: '/images/hero_2.png', title: 'Graphic Era Region', subtitle: 'Premium Collection', badgeText: 'Available', link: '/properties' }
  ];

  const primaryImage = heroConfig?.images?.[0]?.imageUrl 
    ? { ...heroConfig.images[0], imageUrl: heroConfig.images[0].imageUrl.startsWith('http') ? heroConfig.images[0].imageUrl : `${UPLOAD_URL}/${heroConfig.images[0].imageUrl}` }
    : fallbacks[0];

  const secondaryImage = heroConfig?.images?.[1]?.imageUrl
    ? { ...heroConfig.images[1], imageUrl: heroConfig.images[1].imageUrl.startsWith('http') ? heroConfig.images[1].imageUrl : `${UPLOAD_URL}/${heroConfig.images[1].imageUrl}` }
    : fallbacks[1];

  return (
    <div className="relative flex flex-col justify-center">
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pb-32">
        
        {/* Editorial Glassmorphic Hero */}
        <section className="flex flex-col lg:flex-row items-center gap-16 min-h-[100svh] pt-24 pb-12">
          <div className="flex-1 space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/60 backdrop-blur-xl border border-white shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
              <span className="text-xs font-bold tracking-widest uppercase text-primary flex items-center gap-2">
                <HiOutlineSparkles className="w-4 h-4 text-emerald-500" /> Redefining Student Living
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.1]">
              The Modern <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-500">Scholar</span> <br />
              Sanctuary
            </h1>
            
            <p className="text-lg text-gray-600 max-w-xl font-light leading-relaxed">
              We've entirely rebuilt the Dehradun property discovery experience. Fluid, honest, and expertly curated by our local team.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to="/properties" className="group relative overflow-hidden rounded-xl bg-gradient-to-tr from-primary to-emerald-600 px-6 py-3.5 text-white shadow-[0_8px_30px_rgba(4,120,87,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_15px_40px_rgba(4,120,87,0.4)]">
                <span className="relative z-10 font-bold text-base tracking-wide">Enter the Sanctuary</span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              </Link>
              
              <Link to="/contact" className="rounded-xl bg-white/60 backdrop-blur-xl border border-white/50 px-6 py-3.5 text-gray-800 shadow-[0_4px_20px_rgba(0,0,0,0.04)] font-bold text-base transition-all hover:bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                Talk to a Curator
              </Link>
            </div>
          </div>

          {/* Asymmetrical Floating Image Composition */}
          <div className="flex-1 relative w-full aspect-square max-w-xl mt-12 lg:mt-0 xl:-mr-12">
            <div className="absolute top-[5%] right-[0%] w-[75%] h-[80%] rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgba(4,120,87,0.15)] z-20 border-8 border-white/70 backdrop-blur-sm transform rotate-3 hover:rotate-0 transition-transform duration-500">
               <img 
                 src={primaryImage.imageUrl} 
                 alt={primaryImage.title} 
                 className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-700" 
               />
               {(primaryImage.title || primaryImage.subtitle) && (
                 <div className="absolute top-8 left-8 bg-white/40 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/50 shadow-xl max-w-[200px]">
                    {primaryImage.subtitle && <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">{primaryImage.subtitle}</p>}
                    <p className="font-black text-gray-900 text-lg leading-tight">{primaryImage.title}</p>
                 </div>
               )}
            </div>
            <Link 
              to={secondaryImage.link || '#'} 
              className={`absolute bottom-[0%] left-[0%] w-[70%] h-[65%] rounded-[2rem] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.2)] z-30 border-8 border-white/90 backdrop-blur-md transform -rotate-6 hover:rotate-0 transition-transform duration-500 hover:z-40 block ${!secondaryImage.link && 'cursor-default'}`}
            >
               <img 
                 src={secondaryImage.imageUrl} 
                 alt={secondaryImage.title} 
                 className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-700" 
               />
               <div className="absolute bottom-5 left-5 right-5 bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-2xl border border-white/60 transform translate-y-2 hover:translate-y-0 transition-transform">
                  <div className="flex justify-between items-center">
                    <div>
                      {secondaryImage.subtitle && <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1">{secondaryImage.subtitle}</p>}
                      <p className="font-bold text-gray-900 text-base">{secondaryImage.title}</p>
                    </div>
                    {secondaryImage.badgeText && <span className="bg-gradient-to-r from-emerald-500 to-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">{secondaryImage.badgeText}</span>}
                  </div>
               </div>
            </Link>
          </div>
        </section>

        {/* Featured Property Carousel */}
        {featuredProperties.length > 0 && (
          <section className="mt-40">
            <div className="flex justify-between items-end mb-10">
              <div>
                <span className="text-sm font-bold tracking-widest uppercase text-primary mb-2 block">Curated Selection</span>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Featured Properties</h2>
              </div>
              <Link to="/properties" className="hidden md:inline-flex items-center text-primary font-bold hover:underline">
                View entire collection &rarr;
              </Link>
            </div>
            
            <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
              {featuredProperties.map((prop) => (
                <div key={prop._id} className="min-w-[85vw] md:min-w-[400px] snap-center">
                  <PropertyCard property={prop} onClick={handlePropertyClick} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Feature Grid - 21st.dev inspired */}
        <section className="mt-32 grid lg:grid-cols-3 gap-8">
          {[
            { title: "Definitive Quality", desc: "Every property is manually documented and verified by our on-ground curators." },
            { title: "Trusted Local Experts", desc: "We handle the legwork. Get matched with premium, verified properties through our transparent advisory service." },
            { title: "Fluid Discovery", desc: "Experience a seamless, map-based search with our proprietary matchmaking engine." }
          ].map((feature, i) => (
            <div key={i} className="bg-white/50 backdrop-blur-2xl border border-white p-10 rounded-[2.5rem] shadow-[0_8px_40px_rgba(0,0,0,0.03)] hover:bg-white hover:shadow-[0_20px_50px_rgba(4,120,87,0.08)] hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 rounded-[1.25rem] bg-gradient-to-br from-primary/10 to-emerald-400/10 flex items-center justify-center mb-8 border border-white text-primary text-2xl font-black">
                 0{i+1}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{feature.desc}</p>
            </div>
          ))}
        </section>
      </div>
      
      {/* Keyframes for shimmer */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}} />
    </div>
  );
};

export default Home;
