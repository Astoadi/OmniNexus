import { ArrowRight, BarChart3, Box, MapPin, Shield } from "lucide-react";
import { Suspense, lazy } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const LandingNavBar = lazy(() => import("../../components/Navbars/LandingPageNavbar"));

const LandingPage = () => {
  const { logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const FEATURES = [
    {
      title: "Real-Time Atrium",
      desc: "Live inventory syncing between physical shelves and digital storefronts via Drizzle.",
      icon: <Box className="text-indigo-600" />,
      bg: "bg-indigo-50",
    },
    {
      title: "Neural Navigation",
      desc: "Intelligent pathfinding that guides users through malls based on digital wishlists.",
      icon: <MapPin className="text-violet-600" />,
      bg: "bg-violet-50",
    },
    {
      title: "Merchant Intelligence",
      desc: "Phygital analytics tracking digital 'window shopping' vs. physical foot traffic.",
      icon: <BarChart3 className="text-fuchsia-600" />,
      bg: "bg-fuchsia-50",
    },
    {
      title: "Identity Protocol",
      desc: "Multi-tenant JWT authentication securing Mall Admins and Retailers.",
      icon: <Shield className="text-blue-600" />,
      bg: "bg-blue-50",
    },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Suspense fallback={<div className="h-20 bg-white border-b border-gray-100 animate-pulse" />}>
        <LandingNavBar isLoggedIn={isAuthenticated} onLogout={logout} />
      </Suspense>

      {/* --- HERO SECTION: MODERN ELEGANCE --- */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Soft Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/50 rounded-full blur-[120px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-100/50 rounded-full blur-[100px] -ml-24 -mb-24" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-8">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
                The Future of Retail is Phygital
              </span>
            </div>

            <h1 className="text-6xl lg:text-8xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tight">
              Bridging the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                Nexus Gap.
              </span>
            </h1>

            <p className="max-w-md text-lg text-slate-500 mb-10 leading-relaxed font-medium">
              Transforming static physical malls into dynamic, data-driven digital atriums. 
              Real-time inventory, neural navigation, and merchant intelligence in one protocol.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/auth"
                className="px-10 py-5 bg-slate-900 text-white rounded-3xl font-bold text-sm flex items-center gap-3 hover:bg-indigo-600 transition-all hover:shadow-2xl hover:shadow-indigo-200 active:scale-95"
              >
                Enter the Atrium <ArrowRight size={18} />
              </Link>
              <button
                onClick={() => navigate("/malls")}
                className="px-10 py-5 bg-white border border-slate-200 text-slate-900 rounded-3xl font-bold text-sm hover:border-indigo-600 hover:text-indigo-600 transition-all active:scale-95"
              >
                Explore Malls
              </button>
            </div>
          </div>

          {/* Abstract Hero Visual */}
          <div className="hidden lg:block relative">
            <div className="relative z-10 bg-white/40 backdrop-blur-xl border border-white/50 p-8 rounded-[3rem] shadow-2xl">
              <div className="grid grid-cols-2 gap-4">
                <div className="h-48 bg-indigo-100 rounded-[2rem] animate-pulse" />
                <div className="h-48 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center justify-center">
                  <Box size={40} className="text-slate-300" />
                </div>
                <div className="h-48 bg-violet-50 rounded-[2rem] border border-violet-100" />
                <div className="h-48 bg-indigo-600 rounded-[2rem] shadow-xl shadow-indigo-200 flex flex-col justify-end p-6">
                    <div className="h-2 w-12 bg-white/30 rounded-full mb-2" />
                    <div className="h-2 w-full bg-white rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES: MINIMALIST CARDS --- */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-20 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">
              System Capabilities
            </h2>
            <p className="text-slate-500 font-medium leading-relaxed">
              Synchronizing physical retail logic with high-performance digital infrastructure for the modern mall owner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat, i) => (
              <div
                key={i}
                className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:border-indigo-600 transition-all group hover:shadow-xl hover:shadow-indigo-100/50"
              >
                <div className={`mb-8 p-4 w-fit ${feat.bg} rounded-2xl group-hover:scale-110 transition-transform`}>
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CALL TO ACTION --- */}
      <section className="py-40 relative px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[4rem] p-12 lg:p-24 text-center relative overflow-hidden shadow-2xl">
          {/* Decorative Gradient */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/20 to-transparent pointer-events-none" />
          
          <h2 className="relative z-10 text-4xl lg:text-6xl font-black text-white mb-12 tracking-tight">
            Ready to deploy your <br />
            <span className="italic font-light">Phygital Node?</span>
          </h2>
          <button className="relative z-10 px-12 py-6 bg-indigo-600 text-white rounded-3xl font-black tracking-widest text-xs hover:bg-white hover:text-indigo-600 transition-all shadow-xl shadow-indigo-900/20 active:scale-95">
            START INTEGRATION NOW
          </button>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-xl font-black text-slate-900 tracking-tighter">
              OMNI<span className="text-indigo-600">NEXUS</span>
            </span>
            <p className="text-xs text-slate-400 mt-3 font-bold uppercase tracking-[0.2em]">
              Universal Retail Infrastructure
            </p>
          </div>
          <div className="flex gap-8 text-xs font-bold tracking-widest text-slate-500 uppercase">
            <a href="#" className="hover:text-indigo-600 transition-colors">Docs</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Portal</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Status</a>
          </div>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            © 2026 A-QUAD Industries
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;