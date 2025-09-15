import React, { useEffect, useState } from 'react';
import { Phone, Cigarette, Wallet as Volleyball, Music, BarChart3, ChevronDown } from 'lucide-react';

function App() {
  const [isVisible, setIsVisible] = useState({
    about: false,
    hobbies: false,
    daily: false,
    contact: false
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setIsVisible(prev => ({ ...prev, [sectionId]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Header/Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900"></div>
        <div className="relative z-10 text-center px-6">
          <div className="mb-8 animate-fade-in">
            <div className="mb-8 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <img 
                  src="/SmartSelect_20250915-222350_Gallery.jpg" 
                  alt="Rajpal Saini" 
                  className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white/20 shadow-2xl transform group-hover:scale-105 transition-all duration-500 animate-float"
                />
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 animate-slide-up">
              Rajpal Saini
            </h1>
            <div className="flex items-center justify-center gap-3 mb-8">
              <Cigarette className="w-8 h-8 text-orange-400 animate-bounce" />
              <p className="text-2xl md:text-3xl text-gray-300 font-light tracking-wide">
                Chain Smoker
              </p>
              <Cigarette className="w-8 h-8 text-orange-400 animate-bounce animation-delay-500" />
            </div>
          </div>
          
          <button
            onClick={() => scrollToSection('about')}
            className="group flex items-center gap-2 mx-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/25"
          >
            <span className="text-lg font-medium">Discover My Story</span>
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-purple-400 rounded-full animate-float"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-pink-400 rounded-full animate-float animation-delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-5 h-5 bg-blue-400 rounded-full animate-float animation-delay-2000"></div>
        <div className="absolute bottom-20 right-20 w-3 h-3 bg-indigo-400 rounded-full animate-float animation-delay-3000"></div>
      </header>

      {/* About Me Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </h2>
            
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-700 hover:border-purple-500/50 transition-all duration-500 group">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Cigarette className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                    I smoke <span className="text-orange-400 font-semibold">5 to 8 times</span> a day. 
                    I smoke after waking up, then after bath, after lunch, and after dinner too.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <span className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium border border-orange-500/30">
                      Morning Routine
                    </span>
                    <span className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium border border-orange-500/30">
                      Daily Habit
                    </span>
                    <span className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium border border-orange-500/30">
                      Lifestyle
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="py-20 px-6 bg-gray-800/50">
        <div className="max-w-6xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible.hobbies ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              My Hobbies
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'Smoking', icon: Cigarette, color: 'from-orange-400 to-red-500', delay: '0' },
                { name: 'Volleyball', icon: Volleyball, color: 'from-blue-400 to-cyan-500', delay: '200' },
                { name: 'Dance', icon: Music, color: 'from-pink-400 to-purple-500', delay: '400' },
                { name: 'Data Analyst', icon: BarChart3, color: 'from-green-400 to-emerald-500', delay: '600' }
              ].map((hobby, index) => (
                <div
                  key={hobby.name}
                  className={`group bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 shadow-2xl border border-gray-700 hover:border-purple-500/50 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up`}
                  style={{ animationDelay: `${hobby.delay}ms` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${hobby.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto`}>
                    <hobby.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-center text-white mb-2">
                    {hobby.name}
                  </h3>
                  <div className={`h-1 bg-gradient-to-r ${hobby.color} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Daily Life Section */}
      <section id="daily" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible.daily ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Daily Life
            </h2>
            
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-700 hover:border-purple-500/50 transition-all duration-500 text-center group">
              <div className="inline-block p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl mb-8 group-hover:scale-110 transition-transform duration-300">
                <Cigarette className="w-12 h-12 text-purple-400 mx-auto" />
              </div>
              <p className="text-2xl md:text-3xl text-gray-300 leading-relaxed font-light">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold">
                  Smoke daily
                </span> and bath, 
                <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent font-semibold">
                  {" "}never go to college.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-br from-purple-900/50 to-blue-900/50">
        <div className="max-w-4xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-700 hover:border-purple-500/50 transition-all duration-500 text-center group">
              <div className="inline-block p-6 bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl mb-8 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-12 h-12 text-white mx-auto" />
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-6">
                Let's Connect
              </h3>
              
              <p className="text-xl text-gray-300 mb-8">
                Feel free to call me anytime for a chat!
              </p>
              
              <a
                href="tel:9828983977"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 rounded-full hover:from-green-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-green-500/25 text-lg font-medium"
              >
                <Phone className="w-6 h-6" />
                <span className="text-2xl font-mono tracking-wide">9828983977</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 border-t border-gray-700">
        <p className="text-lg">
          © 2025 Rajpal Saini - Living life one smoke at a time
        </p>
      </footer>
    </div>
  );
}

export default App;