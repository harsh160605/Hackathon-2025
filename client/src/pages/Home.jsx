import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiZap, FiMap, FiUsers, FiBarChart2, FiMessageCircle, FiShield, FiArrowRight } from 'react-icons/fi';
import { useEffect, useState } from 'react';

const features = [
  { icon: <FiZap />, title: 'Intelligent Matching', desc: 'AI-powered volunteer-task matching using skill analysis, proximity, and availability. Find the perfect task instantly.' },
  { icon: <FiMap />, title: 'Real-time Operations', desc: 'Interactive live maps showing real-time task locations, urgency hotspots, and volunteer distribution.' },
  { icon: <FiUsers />, title: 'Unified Ecosystem', desc: 'Seamlessly connect and manage multiple NGOs, corporate partners, and thousands of dedicated volunteers.' },
  { icon: <FiBarChart2 />, title: 'Advanced Analytics', desc: 'Data-driven insights with predictive urgency tracking, skill demand forecasting, and performance metrics.' },
  { icon: <FiMessageCircle />, title: 'Smart AI Assistant', desc: '24/7 AI chatbot to guide volunteers, recommend immediate actions, and provide instant operational support.' },
  { icon: <FiShield />, title: 'Automated Prioritization', desc: 'Dynamic urgency scoring based strictly on absolute deadlines, task age, and community impact needs.' }
];

const Home = () => {
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden relative font-sans">
      {/* Background Animated Beams / Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] bg-emerald-500/10 rounded-full blur-[150px] animate-pulse delay-1000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-56 lg:pb-32 px-6 w-full max-w-7xl mx-auto flex flex-col items-center text-center z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-indigo-500/30 backdrop-blur-md mb-8 animate-slide-up shadow-[0_0_20px_rgba(99,102,241,0.2)]">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping"></span>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Next-Gen Volunteer Platform</span>
        </div>

        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 animate-slide-up [animation-delay:100ms] max-w-4xl leading-tight">
          Smart Resource Allocation for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400">Global Impact</span>
        </h1>

        <p className="text-lg lg:text-xl text-slate-400 max-w-2xl mb-12 animate-slide-up [animation-delay:200ms] leading-relaxed">
          Intelligently connect passionate volunteers with urgent community needs using AI-driven skill matching, hyper-local prioritization, and real-time operational data.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 animate-slide-up [animation-delay:300ms] w-full sm:w-auto justify-center px-4">
          {user ? (
            <Link to={user.role === 'admin' ? '/admin' : user.role === 'ngo' ? '/ngo' : '/volunteer'} 
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 font-bold text-white shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
              Access Dashboard <FiArrowRight />
            </Link>
          ) : (
            <>
              <Link to="/signup" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 font-bold text-white shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                Join the Movement <FiArrowRight />
              </Link>
              <Link to="/login" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700 font-bold text-slate-200 hover:bg-slate-700 hover:border-slate-600 transition-all duration-300 flex items-center justify-center">
                Sign In
              </Link>
            </>
          )}
        </div>
        
        {/* Dashboard Preview Mockup */}
        <div className="mt-20 w-full relative animate-slide-up [animation-delay:500ms]">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10"></div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl p-2 shadow-2xl relative overflow-hidden ring-1 ring-white/10 mx-auto max-w-5xl">
            <div className="h-8 border-b border-white/10 flex items-center px-4 gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            {/* Fake Dashboard Content */}
            <div className="grid grid-cols-12 gap-4 h-[400px] p-2 opacity-80">
              <div className="col-span-3 rounded-xl bg-slate-800/50 border border-slate-700/50 p-4 flex flex-col gap-3">
                <div className="h-8 rounded bg-slate-700/50 w-full"></div>
                <div className="h-20 rounded bg-indigo-500/20 border border-indigo-500/20 w-full mt-4"></div>
                <div className="h-8 rounded bg-slate-700/50 w-2/3"></div>
                <div className="h-8 rounded bg-slate-700/50 w-5/6"></div>
              </div>
              <div className="col-span-9 flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-24 rounded-xl bg-slate-800/50 border border-slate-700/50 p-4"></div>
                  <div className="h-24 rounded-xl bg-cyan-900/30 border border-cyan-700/30 p-4"></div>
                  <div className="h-24 rounded-xl bg-slate-800/50 border border-slate-700/50 p-4"></div>
                </div>
                <div className="flex-1 rounded-xl bg-slate-800/50 border border-slate-700/50 relative overflow-hidden">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Divider Section */}
      <section className="relative z-10 bg-slate-900/50 border-y border-white/5 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
            {[
              { val: '25,000+', label: 'Active Volunteers', color: 'text-indigo-400' },
              { val: '450+', label: 'Partnered NGOs', color: 'text-cyan-400' },
              { val: '1.2M', label: 'Hours Dedicated', color: 'text-emerald-400' },
              { val: '98%', label: 'AI Match Accuracy', color: 'text-amber-400' }
            ].map((s, i) => (
              <div key={i} className="text-center px-4">
                <div className={`text-3xl md:text-5xl font-black mb-2 ${s.color} drop-shadow-[0_0_15px_rgba(currentColor,0.5)]`}>{s.val}</div>
                <div className="text-sm font-medium text-slate-400 uppercase letter-spacing-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-6 max-w-7xl mx-auto z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Unleashing the Power of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Intelligent Coordination</span>
          </h2>
          <p className="text-slate-400 text-lg">
            A comprehensive suite built to streamline massive-scale volunteer networks, designed for efficiency, resilience, and maximum community impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="group relative rounded-2xl bg-slate-900/40 border border-white/5 p-6 backdrop-blur-xl hover:bg-slate-800/60 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 h-14 w-14 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-2xl text-cyan-400 mb-6 group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-500 shadow-lg group-hover:shadow-cyan-500/25">
                {f.icon}
              </div>
              <h3 className="relative z-10 text-xl font-bold mb-3 text-slate-100">{f.title}</h3>
              <p className="relative z-10 text-slate-400 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 w-full">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-950/40 pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-12 overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500"></div>
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Community?</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
            Join the automated, AI-driven revolution in disaster response and community assistance today. 
            No more spreadsheets, no more delays.
          </p>
          <Link to="/signup" className="inline-flex px-10 py-4 rounded-xl bg-white text-slate-950 font-bold hover:bg-indigo-50 transition-colors duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-500 text-sm relative z-10 bg-slate-950">
        <p>Built with precision and purpose for Hackathon 2k26.</p>
        <div className="mt-2 flex justify-center gap-4 text-xs font-semibold tracking-widest uppercase">
          <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms</span>
          <span className="hover:text-slate-300 cursor-pointer transition-colors">Contact</span>
        </div>
      </footer>
    </div>
  );
};

export default Home;
