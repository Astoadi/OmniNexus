import { BarChart3, Box, ChevronRight, MapPin, Shield } from "lucide-react";
import { Suspense, lazy, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

// Keeping your Navbar logic safe
const LandingNavBar = lazy(
  () => import("../../components/Navbars/LandingPageNavbar"),
);

const LandingPage = () => {
  const { logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const PROBLEM_STATEMENT =
    "The 'Mall Fatigue' is real: shoppers face inventory uncertainty, navigation exhaustion, and a disconnected digital-to-physical journey. Omni Nexus bridges this gap, transforming static physical stores into dynamic, data-driven digital atriums.";

  const FEATURES = [
    {
      title: "Real-Time Atrium",
      desc: "Live inventory syncing between physical shelves and digital storefronts using our Drizzle-backed asset pipeline.",
      icon: <Box className="text-[#00d4ff]" />,
      color: "border-[#00d4ff]/20",
    },
    {
      title: "Neural Navigation",
      desc: "Intelligent pathfinding that guides users through the physical mall based on their digital wishlists.",
      icon: <MapPin className="text-[#f5c842]" />,
      color: "border-[#f5c842]/20",
    },
    {
      title: "Merchant Intelligence",
      desc: "Phygital analytics for store owners, tracking digital 'window shopping' vs. physical foot traffic.",
      icon: <BarChart3 className="text-[#39ff14]" />,
      color: "border-[#39ff14]/20",
    },
    {
      title: "Identity Protocol",
      desc: "Multi-tenant JWT authentication securing the boundary between Mall Admins and individual Retailers.",
      icon: <Shield className="text-[#ff2d78]" />,
      color: "border-[#ff2d78]/20",
    },
  ];

  // --- 2. ENGINE (Cursor & Animation) ---
  //const [isAuthenticated, setIsAuthenticated] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        setTimeout(() => {
          if (ringRef.current) {
            ringRef.current.style.left = `${e.clientX}px`;
            ringRef.current.style.top = `${e.clientY}px`;
          }
        }, 50); // Slightly snappier follow
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="bg-[#030308] text-[#eef2ff] font-['Rajdhani'] cursor-none overflow-x-hidden selection:bg-[#f5c842] selection:text-black">
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className="fixed w-2 h-2 bg-[#f5c842] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={ringRef}
        className="fixed w-10 h-10 border border-[#f5c842]/30 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
      />

      {/* Navbar Injection */}
      <Suspense fallback={<div className="h-20 bg-black/50 animate-pulse" />}>
        <LandingNavBar isLoggedIn={isAuthenticated} onLogout={logout} />
      </Suspense>

      {/* --- HERO SECTION: CINEMATIC ASYMMETRY --- */}
      <section className="relative min-h-screen flex items-center px-6 lg:px-24">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#f5c842]/[0.02] -skew-x-12 transform origin-top" />
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-[#00d4ff]/10 rounded-full blur-[120px]" />

        <div className="relative z-10 w-full grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39ff14] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39ff14]"></span>
              </span>
              <span className="text-[10px] tracking-[0.3em] font-bold uppercase opacity-70">
                Protocol v2.0 Active
              </span>
            </div>

            <h1 className="font-['Orbitron'] text-6xl md:text-8xl font-black leading-tight mb-8">
              OMNI
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5c842] to-white">
                NEXUS
              </span>
            </h1>

            <p className="max-w-md text-lg text-[#7a80aa] mb-10 leading-relaxed border-l-2 border-[#f5c842] pl-6">
              {PROBLEM_STATEMENT}
            </p>

            <div className="flex flex-wrap gap-6">
              <button className="group relative px-8 py-4 bg-white text-black font-['Orbitron'] font-bold text-xs tracking-widest overflow-hidden transition-all">
                <Link to={"/auth"}>
                  <span className="relative z-10">ENTER THE ATRIUM</span>
                </Link>
                <div className="absolute inset-0 bg-[#f5c842] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
              <button
                onClick={() => navigate("/malls")}
                className="flex items-center gap-3 px-8 py-4 border border-white/10 hover:bg-white/5 transition-all font-['Orbitron'] text-xs tracking-widest font-bold"
              >
                VIEW ARCHITECTURE{" "}
                <ChevronRight size={14} className="text-[#f5c842]" />
              </button>
            </div>
          </div>

          {/* Decorative Technical Graphic */}
          <div className="hidden lg:block relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#f5c842]/20 to-transparent rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative border border-white/5 bg-white/[0.01] backdrop-blur-3xl p-12 rounded-[40px] rotate-3 hover:rotate-0 transition-transform duration-700">
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-32 rounded-2xl border border-white/10 ${i === 2 ? "bg-[#f5c842]/10" : "bg-transparent"}`}
                  />
                ))}
              </div>
              <div className="mt-4 h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-[#f5c842] animate-[loading_3s_infinite]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES: THE "GLASS TERMINAL" LOOK --- */}
      <section className="py-32 px-6 lg:px-24 bg-[#05050f]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="font-['Orbitron'] text-4xl font-bold mb-4 uppercase">
              System Capabilities
            </h2>
            <p className="text-[#7a80aa] max-w-sm">
              Synchronizing the physical retail logic with high-performance
              digital services.
            </p>
          </div>
          <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent via-white/10 to-transparent mx-12 hidden md:block" />
          <div className="text-right">
            <span className="text-6xl font-black opacity-5 font-['Orbitron']">
              01 // 04
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {FEATURES.map((feat, i) => (
            <div
              key={i}
              className={`group p-12 border ${feat.color} hover:bg-white/[0.02] transition-all duration-500 flex flex-col justify-between min-h-[300px]`}
            >
              <div className="mb-8 p-4 w-fit bg-white/5 rounded-lg group-hover:scale-110 transition-transform duration-500">
                {feat.icon}
              </div>
              <div>
                <h3 className="font-['Orbitron'] text-xl font-bold mb-4 tracking-tighter group-hover:text-[#f5c842] transition-colors">
                  {feat.title}
                </h3>
                <p className="text-[#7a80aa] leading-relaxed text-sm">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CALL TO ACTION: MINIMALIST --- */}
      <section className="py-40 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[#f5c842]/5 blur-[120px] rounded-full scale-150" />
        <h2 className="relative z-10 font-['Orbitron'] text-4xl md:text-6xl font-bold mb-12 tracking-tight">
          READY TO GO <span className="italic">PHYGITAL?</span>
        </h2>
        <button className="relative z-10 px-16 py-6 bg-transparent border-2 border-white hover:bg-white hover:text-black transition-all font-['Orbitron'] font-black tracking-[0.5em] text-sm">
          DEPLOY NODE
        </button>
      </section>

      <footer className="border-t border-white/5 py-20 px-6 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-['Orbitron'] text-[#f5c842] font-black tracking-[0.4em] text-lg">
            OMNI NEXUS
          </span>
          <p className="text-[10px] text-[#7a80aa] mt-2 uppercase tracking-[0.2em]">
            Universal Retail Infrastructure Protocol
          </p>
        </div>
        <div className="flex gap-12 text-[10px] font-bold tracking-widest text-[#7a80aa] uppercase">
          <a href="#" className="hover:text-white transition-colors">
            Documentation
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Merchant Portal
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terminal Status
          </a>
        </div>
        <p className="text-[10px] text-[#7a80aa] opacity-40 uppercase tracking-widest">
          © 2026 A-QUAD Industries
        </p>
      </footer>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
