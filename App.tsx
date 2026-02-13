import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  Menu, X, Code, Box, Globe, Shield, Zap, Terminal as TerminalIcon, 
  Cpu, Layers, Smartphone, ArrowRight, Github, Twitter, Disc, Activity,
  Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Send
} from 'lucide-react';

// --- Types ---
interface NavLink {
  label: string;
  href: string;
}

// --- Components ---

// 1. Three.js Background (Ultra Clear Edition)
const BackgroundScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff); // Pure white background
    // Reduced fog significantly for clarity
    scene.fog = new THREE.FogExp2(0xffffff, 0.002); 

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 20;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // --- Floating Shapes Group ---
    const shapesGroup = new THREE.Group();
    scene.add(shapesGroup);

    // Geometries
    const geometries = [
      new THREE.IcosahedronGeometry(1, 0),
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.TorusGeometry(0.6, 0.2, 16, 100),
      new THREE.OctahedronGeometry(1)
    ];

    // Materials (Cleaner, sharper lines)
    const cyanMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4, // Cyan 500
      wireframe: true,
      transparent: true,
      opacity: 0.4, // Increased slightly for visibility against clear white
    });
    
    const purpleMaterial = new THREE.MeshBasicMaterial({
      color: 0x9333ea, // Purple 600
      wireframe: true,
      transparent: true,
      opacity: 0.4, 
    });

    const shapes: { mesh: THREE.Mesh; rotationSpeed: { x: number; y: number } }[] = [];
    const particleCount = 40; // Reduced count for a cleaner look

    for (let i = 0; i < particleCount; i++) {
      const geometry = geometries[Math.floor(Math.random() * geometries.length)];
      const material = Math.random() > 0.5 ? cyanMaterial : purpleMaterial;
      const mesh = new THREE.Mesh(geometry, material);
      
      // Random positions spread out
      mesh.position.x = (Math.random() - 0.5) * 60;
      mesh.position.y = (Math.random() - 0.5) * 40;
      mesh.position.z = (Math.random() - 0.5) * 30; // Depth
      
      // Random Scale
      const scale = Math.random() * 1.5 + 0.5;
      mesh.scale.set(scale, scale, scale);

      // Random Rotation
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      
      shapes.push({
        mesh,
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.02,
          y: (Math.random() - 0.5) * 0.02
        }
      });
      shapesGroup.add(mesh);
    }

    // --- Removed Starfield/Dust Particles for clarity ---

    // --- Ambient Glow ---
    const glowGeo = new THREE.SphereGeometry(5, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.03, // Very subtle
    });
    const glowSphere = new THREE.Mesh(glowGeo, glowMat);
    glowSphere.position.set(-10, -5, -10);
    scene.add(glowSphere);

    const glowSphere2 = new THREE.Mesh(glowGeo, new THREE.MeshBasicMaterial({
        color: 0x9333ea,
        transparent: true,
        opacity: 0.03,
    }));
    glowSphere2.position.set(10, 5, -15);
    scene.add(glowSphere2);


    // --- Animation Loop ---
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      const time = Date.now() * 0.001;

      shapesGroup.rotation.y = time * 0.05;
      shapesGroup.rotation.z = Math.sin(time * 0.1) * 0.05;

      shapes.forEach((item) => {
        item.mesh.rotation.x += item.rotationSpeed.x;
        item.mesh.rotation.y += item.rotationSpeed.y;
      });

      renderer.render(scene, camera);
    };
    animate();

    // Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      if (mountRef.current && mountRef.current.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometries.forEach(g => g.dispose());
      cyanMaterial.dispose();
      purpleMaterial.dispose();
      glowGeo.dispose();
      glowMat.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
};

// 2. Navigation
const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links: NavLink[] = [
    { label: 'Expertise', href: '#features' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#showcase' },
    { label: 'Products', href: '#products' },
    { label: 'Team', href: '#team' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 130; // Height of navbar (md:h-32) + padding
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-40 border-b border-white/10 bg-gradient-to-r from-[#0f172a] to-[#1e3a8a] backdrop-blur-md shadow-lg">
      <div className="container mx-auto px-6 h-24 md:h-32 flex items-center justify-between transition-all duration-300">
        <a href="#" className="hover:scale-105 transition-transform" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          {/* Updated URL to match footer and increased desktop size (md:h-28) */}
          <img src="https://i.ibb.co/1YkH8hZk/Com.png" alt="DevVerse" className="h-20 md:h-28 w-auto object-contain transition-all duration-300" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              onClick={(e) => handleScroll(e, link.href)}
              className="text-base font-bold text-white hover:text-cyan-400 transition-colors uppercase tracking-wider cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex">
          <button 
            onClick={(e) => handleScroll(e, '#contact')}
            className="px-6 py-2 bg-white/10 border border-white/20 text-white text-base font-bold uppercase tracking-widest hover:bg-cyan-600 hover:border-cyan-600 transition-all duration-300 cursor-pointer"
          >
            Launch App
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-[#0f172a] border-b border-white/10 p-6 flex flex-col space-y-4 animate-fade-in-down shadow-2xl">
          {links.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-xl font-bold text-white hover:text-cyan-400 cursor-pointer"
              onClick={(e) => handleScroll(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <button 
            onClick={(e) => handleScroll(e, '#contact')}
            className="w-full py-3 bg-cyan-600 text-white font-bold uppercase hover:bg-cyan-500 transition-colors"
          >
            Launch App
          </button>
        </div>
      )}
    </nav>
  );
};

// 2b. Profile Frame Component (Light Theme + Animated Carousel)
const ProfileFrame: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const profiles = [
    { 
      name: "Alex Chen", 
      role: "Full Stack Engineer", 
      img: "https://i.ibb.co/qHcVppJ/Ultrarealistic-photo-of-202602130929.jpg",
      lvl: "99"
    },
    { 
      name: "Sarah Miller", 
      role: "System Architect", 
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
      lvl: "97"
    },
    { 
      name: "David Park", 
      role: "AI Researcher", 
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      lvl: "95"
    }
  ];

  useEffect(() => {
    // 4000ms total cycle ensures ~2s wait time + transition time
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % profiles.length);
    }, 4000); 
    return () => clearInterval(interval);
  }, [profiles.length]);

  const getPositionClass = (index: number) => {
    if (index === activeIndex) {
      // Active: Center
      return "translate-x-0 translate-y-0 opacity-100 z-10 scale-100";
    } else if (index === (activeIndex + 1) % profiles.length) {
      // Next: Top Right (Entrance Position)
      return "translate-x-[50%] -translate-y-[50%] opacity-0 z-0 scale-90";
    } else {
      // Previous: Bottom Left (Exit Position)
      return "-translate-x-[50%] translate-y-[20%] opacity-0 z-0 scale-90";
    }
  };

  return (
    <div className="relative w-full max-w-[300px] md:max-w-[360px] lg:max-w-[500px] mx-auto aspect-[2/3] group perspective-1000">
      {/* Animated Glow Background - Static */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-300 via-purple-300 to-cyan-300 rounded-[2.5rem] blur-xl opacity-40 group-hover:opacity-70 transition duration-1000 animate-gradient-xy"></div>
      
      {/* Main Frame Container - Static */}
      <div className="relative h-full w-full bg-gray-50 rounded-[2.5rem] border border-white/50 overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
        
        {/* Render All Profiles with Transitions */}
        {profiles.map((profile, index) => (
          <div 
            key={index} 
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${getPositionClass(index)}`}
          >
             {/* The Image Wrapper */}
            <div className="absolute inset-2 rounded-[2rem] overflow-hidden bg-gray-200 shadow-inner">
                <img 
                    src={profile.img} 
                    alt={profile.name} 
                    className="w-full h-full object-cover transition-all duration-700 ease-out"
                />
                
                {/* Overlay Gradient at Bottom - Reduced opacity */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-100"></div>
                
                {/* Tech Grid Overlay - Subtle */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            </div>

            {/* Info Badge - Attached to profile */}
            <div className="absolute bottom-10 left-10 z-30">
                 <div className="flex items-center space-x-2 mb-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-[10px] font-mono text-cyan-300 tracking-[0.2em] uppercase drop-shadow-md">System Online</span>
                 </div>
                 <h3 className="text-3xl font-bold text-white mb-1 tracking-tight drop-shadow-lg">{profile.name}</h3>
                 <p className="text-sm text-gray-300 font-mono border-l-2 border-purple-500 pl-3 drop-shadow">{profile.role}</p>
            </div>
            
            {/* Floating Level - Attached to profile */}
            <div className="absolute top-12 right-10 z-30 px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
                <span className="text-[10px] font-mono text-white font-bold">LVL. {profile.lvl}</span>
            </div>
          </div>
        ))}

        {/* Static Frame Decors (Corner accents stay on top of everything) */}
        <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-cyan-400 rounded-tl-2xl z-40 opacity-90 shadow-[0_0_10px_rgba(34,211,238,0.5)] pointer-events-none"></div>
        <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-purple-500 rounded-br-2xl z-40 opacity-90 shadow-[0_0_10px_rgba(168,85,247,0.5)] pointer-events-none"></div>
        <div className="absolute top-8 right-8 w-3 h-3 bg-white/50 rounded-full z-40 backdrop-blur pointer-events-none"></div>
        
        {/* Decorative Lines */}
        <div className="absolute top-1/2 -right-3 w-1 h-24 bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-60 pointer-events-none"></div>
        <div className="absolute top-1/2 -left-3 w-1 h-24 bg-gradient-to-b from-transparent via-purple-400 to-transparent opacity-60 pointer-events-none"></div>

      </div>
    </div>
  );
};

// 3. Hero Section
const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 md:pt-40 pb-20 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full min-h-[80vh]">
        <div className="flex flex-col justify-center order-1 lg:order-none">
          <div className="inline-block w-fit px-3 py-1 mb-6 border border-green-600/30 bg-green-50 rounded-full animate-slide-in-left">
            <span className="text-xs font-mono text-green-700 font-bold">v2.4.1 — Production Ready</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold leading-tight mb-6 text-slate-900 animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
            Build. Ship. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">
              Dominate.
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-600 max-w-2xl mb-10 font-light leading-relaxed animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
            The ultimate ecosystem for software engineers and game developers. 
            Deploy infinite scale backends and high-fidelity rendering engines in seconds.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12 md:mb-20 animate-slide-in-left" style={{ animationDelay: '0.4s' }}>
            <button className="px-8 py-4 bg-slate-900 text-white font-bold text-lg uppercase tracking-wide hover:bg-cyan-600 hover:scale-105 transition-all duration-300 shadow-xl">
              Start Building Free
            </button>
            <button className="px-8 py-4 bg-transparent border border-slate-300 text-slate-700 font-medium text-lg uppercase tracking-wide hover:border-purple-600 hover:text-purple-600 transition-all duration-300">
              View Showcase
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-8 border-t border-slate-200 pt-8 max-w-xl animate-slide-in-left" style={{ animationDelay: '0.6s' }}>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-mono text-slate-900">48K+</h3>
              <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest mt-1">Active Devs</p>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-mono text-slate-900">12K</h3>
              <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest mt-1">Projects</p>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold font-mono text-slate-900">99.9%</h3>
              <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest mt-1">Uptime SLA</p>
            </div>
          </div>
        </div>

        {/* Profile Frame - Visible on all screens now */}
        <div className="flex justify-center items-center h-full w-full relative order-2 lg:order-none mt-8 lg:mt-0">
          <ProfileFrame />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute right-10 bottom-10 hidden md:flex flex-col items-center gap-4">
        <span className="text-xs font-mono text-slate-400 [writing-mode:vertical-rl] tracking-widest">SCROLL TO EXPLORE</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-cyan-500 to-transparent"></div>
      </div>
    </section>
  );
};

// 4. Tech Marquee
const TechMarquee: React.FC = () => {
  const techs = [
    'React', 'Unity', 'Unreal Engine', 'Rust', 'WebGL', 'Three.js', 
    'Vulkan', 'WASM', 'GLSL', 'Node.js', 'TypeScript', 'Godot', 
    'Next.js', 'Python', 'Go', 'Docker', 'Kubernetes'
  ];

  return (
    <div className="w-full bg-slate-50 border-y border-slate-200 py-6 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10" />
      
      <div className="flex animate-marquee whitespace-nowrap">
        {[...techs, ...techs].map((tech, i) => (
          <span key={i} className="mx-8 text-xl font-mono text-slate-400 hover:text-cyan-600 transition-colors cursor-default">
            {tech}
          </span>
        ))}
      </div>
      <style>{`
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

// 5. Features Grid
const features = [
  { icon: <Globe className="w-6 h-6" />, title: 'Real-Time Collab', desc: 'Sync state across millions of clients instantly.', tag: 'WebSocket' },
  { icon: <Box className="w-6 h-6" />, title: 'Game Dev Toolkit', desc: 'Asset pipelines optimized for Unity & Unreal.', tag: 'Pipeline' },
  { icon: <Cpu className="w-6 h-6" />, title: 'AI Code Intelligence', desc: 'Context-aware autocompletion and refactoring.', tag: 'LLM' },
  { icon: <Zap className="w-6 h-6" />, title: 'One-Click Deploy', desc: 'Push to git, we handle the global edge scaling.', tag: 'CI/CD' },
  { icon: <Shield className="w-6 h-6" />, title: 'Security by Default', desc: 'Enterprise-grade encryption and DDoS protection.', tag: 'SOC2' },
  { icon: <Activity className="w-6 h-6" />, title: 'Performance Insights', desc: 'Real-time flamegraphs and memory profiling.', tag: 'Metrics' },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 container mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-4xl font-bold mb-4 glitch-hover w-fit text-slate-900">Expertise_</h2>
        <p className="text-slate-600 max-w-xl">
          Everything you need to build the next generation of digital experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div key={i} className="glass-panel p-8 rounded-xl group relative overflow-hidden transition-all duration-300 hover:-translate-y-2">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
              <span className="font-mono text-xs text-cyan-600">0{i + 1}</span>
            </div>
            
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 text-cyan-600 group-hover:scale-110 transition-transform">
              {f.icon}
            </div>
            
            <h3 className="text-xl font-bold mb-2 text-slate-900 group-hover:text-cyan-700 transition-colors">{f.title}</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">{f.desc}</p>
            
            <span className="inline-block px-2 py-1 bg-slate-100 rounded text-[10px] font-mono text-slate-500 border border-slate-200 group-hover:border-cyan-200 group-hover:text-cyan-700 transition-colors">
              {f.tag}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

// 6. Terminal Component (Kept dark for contrast, but refined)
const Terminal: React.FC = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState("");
  const stateRef = useRef({ lineIndex: 0, charIndex: 0, isDeleting: false });

  const fullText = [
    "user@devverse:~$ initialize devverse",
    "> Loading core modules...",
    "> Connect to neural net... [OK]",
    "> Bypass security protocol... [SUCCESS]",
    "> Optimizing render pipeline...",
    "> DevVerse v2.4.1 initialized."
  ];

  useEffect(() => {
    let timeoutId: any;
    const animate = () => {
      const { lineIndex, charIndex, isDeleting } = stateRef.current;
      const currentFullLine = fullText[lineIndex];

      if (!isDeleting) {
        if (charIndex < currentFullLine.length) {
          const nextChar = currentFullLine[charIndex];
          setCurrentLine((prev) => prev + nextChar);
          stateRef.current.charIndex++;
          timeoutId = setTimeout(animate, Math.random() * 50 + 30);
        } else {
          if (lineIndex < fullText.length - 1) {
            setLines((prev) => [...prev, currentFullLine]);
            setCurrentLine("");
            stateRef.current.lineIndex++;
            stateRef.current.charIndex = 0;
            timeoutId = setTimeout(animate, 400);
          } else {
            stateRef.current.isDeleting = true;
            timeoutId = setTimeout(animate, 2000);
          }
        }
      } else {
        if (charIndex > 0) {
          setCurrentLine((prev) => prev.slice(0, -1));
          stateRef.current.charIndex--;
          timeoutId = setTimeout(animate, 30);
        } else {
          stateRef.current.isDeleting = false;
          timeoutId = setTimeout(animate, 500);
        }
      }
    };
    timeoutId = setTimeout(animate, 1000);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="w-full max-w-3xl mx-auto rounded-lg overflow-hidden border border-slate-200 bg-slate-900 shadow-2xl">
        <div className="h-8 bg-slate-800 flex items-center px-4 space-x-2 border-b border-slate-700">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <div className="ml-4 text-xs font-mono text-slate-400">bash — 80x24</div>
        </div>
        <div className="p-6 font-mono text-sm h-64 overflow-y-auto custom-scrollbar">
          {lines.map((line, i) => (
            <div key={i} className={`${i === 0 ? 'text-slate-300' : 'text-green-400'} mb-1`}>
              {line}
            </div>
          ))}
          <div className={`${lines.length === 0 ? 'text-slate-300' : 'text-green-400'}`}>
            {currentLine}
            <span className="animate-pulse inline-block w-2 h-4 bg-green-400 align-middle ml-1"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 7. Services Section (Sticky)
const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative border-y border-slate-200 bg-slate-50">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-12">
        {/* Left Sticky */}
        <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
          <h2 className="text-4xl font-bold mb-6 text-slate-900">Services & <br/>Solutions</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            We don't just provide tools; we provide the architectural foundation for your most ambitious projects.
            From custom engines to AI integration, we scale with you.
          </p>
          <div className="flex flex-wrap gap-2">
            {['TypeScript', 'Rust', 'WebGPU', 'WASM', 'Vulkan', 'DirectX', 'TensorFlow'].map(tech => (
              <span key={tech} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-mono text-slate-500 shadow-sm">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right List */}
        <div className="lg:w-2/3 flex flex-col space-y-4">
          {[
            { title: "Custom Engine Development", desc: "Bespoke rendering engines for web and native.", color: "group-hover:text-purple-600" },
            { title: "Full Stack Architectures", desc: "Serverless, edge-ready, and infinitely scalable.", color: "group-hover:text-cyan-600" },
            { title: "AI / ML Integration", desc: "Embed LLMs and diffusers directly into your workflow.", color: "group-hover:text-green-600" },
            { title: "WebGL Experiences", desc: "Award-winning immersive 3D websites.", color: "group-hover:text-orange-600" }
          ].map((s, i) => (
            <div key={i} className="group p-8 bg-white border border-slate-200 rounded-xl hover:shadow-lg transition-all cursor-pointer flex justify-between items-center">
              <div>
                <h3 className={`text-2xl font-bold mb-2 transition-colors text-slate-900 ${s.color}`}>{s.title}</h3>
                <p className="text-slate-500 group-hover:text-slate-700">{s.desc}</p>
              </div>
              <ArrowRight className="w-6 h-6 text-slate-400 group-hover:text-slate-900 transition-all transform group-hover:translate-x-2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 8. Showcase (Note: Text remains white as it is over dark images)
const projects = [
  { 
    title: "Neon Horizon", 
    cat: "Game Engine", 
    tags: ["C++", "Vulkan"], 
    img: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=800"
  },
  { 
    title: "CyberDeck OS", 
    cat: "System Utility", 
    tags: ["Rust", "WASM"], 
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Void Walker", 
    cat: "VR Experience", 
    tags: ["Unity", "C#"], 
    img: "https://images.unsplash.com/photo-1622979135225-d2ba269fb1bd?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Aether Grid", 
    cat: "Cloud Infra", 
    tags: ["Go", "K8s"], 
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Synth Soul", 
    cat: "AI Audio", 
    tags: ["Python", "PyTorch"], 
    img: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800" 
  },
  { 
    title: "Nexus Protocol", 
    cat: "Blockchain", 
    tags: ["Solidity", "Web3"], 
    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800" 
  }
];

const Showcase: React.FC = () => {
  return (
    <section id="showcase" className="py-24 container mx-auto px-6">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-bold mb-2 text-slate-900">Projects</h2>
          <p className="text-slate-500 font-mono text-sm">/// PROJECT_INDEX_2025</p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition-colors">
          <span className="text-sm font-bold uppercase tracking-wider">View All</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div key={i} className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-500">
            {/* Background Image */}
            <div className="absolute inset-0 bg-slate-900">
               <img src={p.img} alt={p.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
            </div>
            
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-90" />
            
            {/* Grid Overlay - Aesthetic */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
            
            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
              <div className="flex justify-end">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 border border-white/20">
                  <ArrowRight className="w-5 h-5 text-white" />
                </div>
              </div>
              
              <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs font-mono text-cyan-400 mb-2 block tracking-wider uppercase">{p.cat}</span>
                <h3 className="text-3xl font-bold mb-4 text-white leading-tight">{p.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map(t => (
                    <span key={t} className="px-2 py-1 bg-white/10 backdrop-blur rounded text-[10px] font-mono border border-white/20 text-gray-200 uppercase tracking-wide">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// 9. Products (Replaces Pricing)
const Products: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const products = [
    { 
      title: "Neural Link SDK", 
      desc: "Direct brain-computer interface for seamless I/O.", 
      img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      title: "Quantum Cloud", 
      desc: "Distributed qubit processing for massive simulations.", 
      img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      title: "Holo-Render Engine", 
      desc: "Volumetric streaming protocol for AR/VR.", 
      img: "https://images.unsplash.com/photo-1617802690992-1ce567c65e6d?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      title: "Cyber-Sentinel", 
      desc: "Autonomous AI security and penetration testing.", 
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" 
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [products.length]);

  // Logic for positions: Center, Left, Right, Hidden
  const getCardStyle = (index: number) => {
    const len = products.length;
    // Normalize index comparison
    const isCenter = index === activeIndex;
    const isRight = index === (activeIndex + 1) % len;
    const isLeft = index === (activeIndex - 1 + len) % len;
    
    if (isCenter) {
      // Center: Largest, centered, full opacity
      return "z-30 scale-110 opacity-100 translate-x-0 brightness-100";
    } else if (isRight) {
      // Right: Smaller, pushed to right, lower opacity
      return "z-20 scale-90 opacity-60 translate-x-[30%] md:translate-x-[55%] lg:translate-x-[75%] brightness-50";
    } else if (isLeft) {
      // Left: Smaller, pushed to left, lower opacity
      return "z-20 scale-90 opacity-60 -translate-x-[30%] md:-translate-x-[55%] lg:-translate-x-[75%] brightness-50";
    } else {
      // Hidden: Behind everything, waiting
      return "z-10 scale-75 opacity-0 translate-y-10";
    }
  };

  return (
    <section id="products" className="py-32 container mx-auto px-6 overflow-hidden min-h-[800px] flex flex-col justify-center">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 tracking-tight">Our Products</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Next-generation infrastructure for the digital frontier.
        </p>
      </div>

      {/* Carousel Container */}
      <div className="relative h-[500px] w-full max-w-5xl mx-auto flex items-center justify-center">
        {products.map((product, i) => (
          <div 
            key={i}
            className={`absolute w-[280px] md:w-[320px] lg:w-[380px] aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${getCardStyle(i)}`}
          >
            {/* Image */}
            <div className="absolute inset-0 bg-slate-900">
               <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-8">
               <div className="inline-block px-3 py-1 mb-3 rounded-full border border-cyan-500/30 bg-cyan-900/20 backdrop-blur-md">
                 <span className="text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-widest">v2.0 Available</span>
               </div>
               <h3 className="text-2xl font-bold text-white mb-2">{product.title}</h3>
               <p className="text-slate-300 text-sm leading-relaxed">{product.desc}</p>
            </div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

// 10. Contact Section
const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 container mx-auto px-6 border-t border-slate-200 bg-slate-50 relative overflow-hidden">
        {/* Decorative background elements if needed */}
        <div className="max-w-4xl mx-auto relative z-10">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4 text-slate-900">Ready to Launch?</h2>
                <p className="text-slate-600">Start your journey with DevVerse today.</p>
            </div>
            
            <div className="glass-panel p-8 md:p-12 rounded-2xl shadow-xl">
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Name</label>
                            <input type="text" className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all" placeholder="John Doe" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Email</label>
                            <input type="email" className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all" placeholder="john@example.com" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Message</label>
                        <textarea rows={4} className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all" placeholder="Tell us about your project..."></textarea>
                    </div>
                    <button type="button" className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold uppercase tracking-widest rounded-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2">
                        <span>Send Message</span>
                        <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    </section>
  );
};

// 11. Footer (Updated to dark blue design)
const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] text-white py-16">
       <div className="container mx-auto px-6">
         {/* Changed items-center to items-start to align content to top (moving nav buttons up) */}
         <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
            
            {/* Left Section: Logo, Tagline, Socials */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left lg:w-1/3">
               <div className="mb-4">
                  <img src="https://i.ibb.co/1YkH8hZk/Com.png" alt="Company Logo" className="h-20 lg:h-64 w-auto object-contain" />
               </div>
               <p className="text-slate-400 text-lg max-w-xs mb-8">
                 Building smart software for real-world businesses.
               </p>
               
               {/* Moved Social Icons here */}
               <div className="flex justify-center lg:justify-start gap-6">
                  <Facebook className="w-6 h-6 text-white hover:text-cyan-400 cursor-pointer transition-colors" />
                  <Instagram className="w-6 h-6 text-white hover:text-pink-400 cursor-pointer transition-colors" />
                  <Linkedin className="w-6 h-6 text-white hover:text-blue-400 cursor-pointer transition-colors" />
                  <Twitter className="w-6 h-6 text-white hover:text-cyan-400 cursor-pointer transition-colors" />
               </div>
            </div>

            {/* Middle Section: Contact Info */}
            <div className="flex flex-col space-y-4 lg:space-y-6 w-full lg:w-1/3 max-w-sm lg:max-w-lg mt-8 lg:mt-10">
               {/* Phone */}
               <div className="flex items-center p-4 lg:p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
                  <div className="p-2 lg:p-3 bg-white/10 rounded-full mr-4 lg:mr-6">
                    <Phone className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <span className="text-slate-200 lg:text-xl">+1 (555) 123-4567</span>
               </div>
               {/* Email */}
               <div className="flex items-center p-4 lg:p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
                  <div className="p-2 lg:p-3 bg-white/10 rounded-full mr-4 lg:mr-6">
                    <Mail className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <span className="text-slate-200 lg:text-xl">info@company.com</span>
               </div>
               {/* Address */}
               <div className="flex items-center p-4 lg:p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
                  <div className="p-2 lg:p-3 bg-white/10 rounded-full mr-4 lg:mr-6">
                    <MapPin className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                  </div>
                  <span className="text-slate-200 lg:text-xl">123 Tech Park, San Francisco, CA 94105</span>
               </div>
            </div>

            {/* Right Section: Navigation */}
            <div className="flex flex-col items-center lg:items-end lg:w-1/3 mt-8 lg:mt-10">
                <div className="flex flex-wrap justify-center lg:justify-end gap-8 lg:gap-12">
                  {['Home', 'About', 'Services', 'Contact'].map((item) => (
                    <a key={item} href="#" className="text-lg text-slate-300 hover:text-white transition-colors">
                      {item}
                    </a>
                  ))}
                </div>
            </div>

         </div>
       </div>
    </footer>
  );
};

// --- Main App ---
const App: React.FC = () => {
  return (
    <div className="min-h-screen text-slate-900 selection:bg-cyan-200 selection:text-cyan-900">
      <BackgroundScene />
      <Navbar />
      
      <main>
        <Hero />
        <TechMarquee />
        <Features />
        <Terminal />
        <Services />
        <Showcase />
        <Products />
        <section id="team" className="py-24 container mx-auto px-6 border-t border-slate-200">
            <div className="mb-12">
                <h2 className="text-4xl font-bold mb-4 text-slate-900">Team Members</h2>
                <p className="text-slate-600">Building the simulation, one block at a time.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { name: "Alex Chen", role: "Founder / CEO", bio: "Ex-Google DeepMind." },
                    { name: "Sarah Connor", role: "CTO", bio: "Kernel hacker & Rust evangelist." },
                    { name: "David Kim", role: "Head of Product", bio: "Design systems obsessive." },
                    { name: "Elena Vo", role: "Lead Engineer", bio: "WebGL wizard." }
                ].map((member, i) => (
                    <div key={i} className="glass-panel p-6 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all group">
                        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-slate-100 to-slate-200 rounded-full mb-4 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform ring-2 ring-transparent group-hover:ring-cyan-400">
                            {['👨‍💻', '👩‍💻', '🧑‍🎨', '👩‍🚀'][i]}
                        </div>
                        <h3 className="font-bold text-lg text-slate-900">{member.name}</h3>
                        <p className="text-cyan-600 text-xs font-mono uppercase tracking-widest mb-2">{member.role}</p>
                        <p className="text-slate-500 text-sm">{member.bio}</p>
                    </div>
                ))}
            </div>
        </section>
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;