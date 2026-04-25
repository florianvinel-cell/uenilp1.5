"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Check,
  CircleAlert,
  Clock3,
  Globe2,
  Shield,
  Sparkles,
  Star,
  Zap,
  PhoneCall,
  Rocket,
  MousePointer2,
  TrendingDown,
  Coins,
  ArrowUpRight,
  ShieldCheck,
  Infinity,
} from "lucide-react";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

// --- 12/10 CREATIVE COMPONENTS ---

function FluidHeading({ text, className }: { text: string; className?: string }) {
  return (
    <motion.h1 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-balance leading-[0.85] tracking-tighter ${className}`}
    >
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block mr-[0.2em] whitespace-nowrap">
          {word}
        </span>
      ))}
    </motion.h1>
  );
}

function LossCalculator() {
  const [leadValue, setLeadValue] = useState(150);
  const [lostLeads, setLostLeads] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLostLeads(prev => prev + (leadValue / (30 * 24 * 60 * 60)));
    }, 100);
    return () => clearInterval(interval);
  }, [leadValue]);

  return (
    <Card className="glass-card border-rose-500/30 bg-rose-500/5 p-6 md:p-10 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <TrendingDown className="h-24 w-24 text-rose-500" />
      </div>
      <div className="relative z-10 space-y-6">
        <Badge variant="outline" className="border-rose-400 text-rose-400 animate-pulse">LIVE LOSS TRACKER</Badge>
        <h3 className="text-2xl md:text-3xl font-black text-white">The Cost of "Doing It Later"</h3>
        <p className="text-zinc-400 text-sm md:text-base max-w-md">
          Every second your business stays in the "Ghost Town" phase, you're bleeding potential revenue.
        </p>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-zinc-500 uppercase tracking-widest">
            <span>Avg. Lead Value</span>
            <span>${leadValue}</span>
          </div>
          <input 
            type="range" 
            min="50" 
            max="1000" 
            step="50" 
            value={leadValue} 
            onChange={(e) => setLeadValue(parseInt(e.target.value))}
            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
          />
        </div>

        <div className="pt-4 border-t border-white/5">
          <div className="text-sm font-bold text-rose-400 mb-1">REVENUE LEAKING SINCE YOU OPENED THIS PAGE:</div>
          <div className="text-5xl md:text-7xl font-black text-white tabular-nums">
            ${lostLeads.toFixed(4)}
          </div>
        </div>
      </div>
    </Card>
  );
}

function PerspectiveCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect();
    const midX = rect.left + rect.width / 2;
    const midY = rect.top + rect.height / 2;
    x.set(e.clientX - midX);
    y.set(e.clientY - midY);
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={`relative transition-transform duration-200 ease-out ${className}`}
    >
      {children}
    </motion.div>
  );
}

function MagneticButton({ children, className, href }: { children: React.ReactNode; className?: string; href?: string }) {
  const x = useSpring(0, { stiffness: 150, damping: 15 });
  const y = useSpring(0, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const midX = rect.left + rect.width / 2;
    const midY = rect.top + rect.height / 2;
    x.set((e.clientX - midX) * 0.35);
    y.set((e.clientY - midY) * 0.35);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x, y }}
      className="inline-block"
    >
      <Button asChild size="lg" className={className}>
        <a href={href || "#"}>{children}</a>
      </Button>
    </motion.div>
  );
}

function GlassCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className={`group relative rounded-3xl border border-white/10 bg-zinc-900/50 backdrop-blur-xl p-8 transition-colors hover:border-indigo-500/50 ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(99, 102, 241, 0.15), transparent 80%)`,
        }}
      />
      {children}
    </motion.div>
  );
}


// --- MAIN 12/10 EXPERIENCE ---

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950 flex items-center justify-center"><Sparkles className="h-8 w-8 animate-pulse text-indigo-400" /></div>}>
      <LandingPage />
    </Suspense>
  );
}

function LandingPage() {
  const containerRef = useRef<HTMLElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const glowY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  
  const searchParams = useSearchParams();
  const niche = searchParams.get("niche") || "local";
  const [slots, setSlots] = useState(7);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlots((prev) => (prev > 1 ? prev - (Math.random() > 0.8 ? 1 : 0) : prev));
    }, 25000);
    return () => clearInterval(interval);
  }, []);

  const nicheData = useMemo(() => {
    const data: Record<string, { title: string, hero: string, sub: string, example: string }> = {
      plumbing: { 
        title: "PLUMBING",
        hero: "The Last Website You'll Ever Buy.",
        sub: "Stop playing with templates. We build your professional plumbing engine, write the copy, and launch in 7 days.",
        example: "https://images.unsplash.com/photo-1581244276891-833938de1b32?auto=format&fit=crop&w=1200&q=80"
      },
      salon: { 
        title: "SALON",
        hero: "Fill Every Chair. On Autopilot.",
        sub: "Your talent is premium. Your website should be too. Expert build, custom copy, and zero technical stress.",
        example: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80"
      },
      local: { 
        title: "UENI PLUS",
        hero: "Expert-Built. Profit-Ready. Live in 7 Days.",
        sub: "No more 'Ghost Town' websites. Get a conversion-ready online presence with zero DIY headaches.",
        example: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80"
      }
    };
    return data[niche.toLowerCase()] || data.local;
  }, [niche]);

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.utils.toArray(".reveal-section").forEach((section: any) => {
      gsap.from(section, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      });
    });
  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="min-h-screen bg-black text-zinc-100 selection:bg-indigo-500/30 overflow-x-hidden">
      {/* NOISE OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* 12/10 DYNAMIC BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[#050505]" />
        <motion.div 
          className="absolute h-[1000px] w-[1000px] rounded-full bg-indigo-600/10 blur-[140px]"
          style={{ x: glowX, y: glowY, translateX: "-50%", translateY: "-50%" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>

      <header className="sticky top-0 z-[60] border-b border-white/5 bg-black/60 backdrop-blur-2xl">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center transition-transform group-hover:scale-110">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className="text-base font-black tracking-tighter uppercase">{nicheData.title}</span>
          </a>
          <div className="hidden md:flex gap-10 text-sm font-bold uppercase tracking-widest text-zinc-500">
            <a href="#loss" className="hover:text-white transition-colors">The Cost</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#pricing" className="hover:text-white transition-colors">Offer</a>
          </div>
          <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 rounded-full px-6" asChild>
            <a href="#checkout">Get My Site</a>
          </Button>
        </nav>
      </header>

      {/* 12/10 HERO SECTION */}
      <section 
        className="relative pt-24 pb-32 px-6 overflow-hidden min-h-[90vh] flex flex-col justify-center"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseX.set(e.clientX - rect.left);
          mouseY.set(e.clientY - rect.top);
        }}
      >
        <div className="mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <Badge variant="secondary" className="px-6 py-2 border border-white/10 bg-white/5 text-zinc-300 rounded-full font-bold uppercase tracking-[0.2em] text-[10px]">
              Available Worldwide — 4.8/5 Trustpilot
            </Badge>
          </motion.div>
          
          <FluidHeading 
            text={nicheData.hero} 
            className="text-[13vw] md:text-[8vw] lg:text-[7vw] font-black text-white mb-10" 
          />
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mx-auto max-w-3xl text-lg md:text-2xl text-zinc-400 mb-12 text-balance"
          >
            {nicheData.sub} <span className="text-white font-bold">We build the engine, you handle the growth.</span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Button asChild size="lg" className="bg-white text-black hover:bg-zinc-200 px-12 h-16 text-xl font-black rounded-full w-full sm:w-auto transition-transform hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.15)]">
              <a href="#checkout">Start My Build For $49</a>
            </Button>
            <Button variant="ghost" size="lg" className="rounded-full h-16 px-10 text-zinc-400 hover:text-white border border-transparent hover:border-white/10">
              <PhoneCall className="mr-3 h-5 w-5" /> Book a Consultation
            </Button>
          </motion.div>
        </div>
      </section>

      {/* THE LOSS CALCULATOR (Technical Creativity) */}
      <section id="loss" className="reveal-section py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <Badge className="bg-rose-500/10 text-rose-400 border-rose-500/20">The Opportunity Cost</Badge>
              <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">The DIY Trap is Killing Your Growth.</h2>
              <p className="text-xl text-zinc-400 leading-relaxed">
                You're a professional. You shouldn't be playing with website templates on a Sunday night. While you struggle with "Design Settings," your competitors are closing the leads that belong to you.
              </p>
              <div className="flex gap-4">
                <div className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <TrendingDown className="text-rose-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-white">Ghost Town Analytics</h4>
                  <p className="text-sm text-zinc-500">92% of local business sites fail the "First 3-Second" Trust Test.</p>
                </div>
              </div>
            </div>
            <PerspectiveCard>
              <LossCalculator />
            </PerspectiveCard>
          </div>
        </div>
      </section>

      {/* THE 12/10 SHOWCASE (Design Creativity) */}
      <section className="reveal-section py-32 px-6 relative overflow-hidden bg-white/[0.01]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-20 space-y-4">
            <Badge variant="outline" className="border-indigo-500/30 text-indigo-400">7.6% CTR PEAK PERFORMANCE</Badge>
            <h2 className="text-5xl md:text-8xl font-black text-white tracking-tight">The 2030 Standard.</h2>
          </div>
          
          <PerspectiveCard className="max-w-5xl mx-auto">
            <GlassCard className="p-0 overflow-hidden border-indigo-500/30 group">
              <div className="aspect-[16/10] md:aspect-[21/9] relative">
                <Image 
                  src={nicheData.example} 
                  alt="UENI Website Example" 
                  fill 
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-10 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Live Build Example</span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black text-white">Built for {niche.toUpperCase()}. Optimized for Profit.</h3>
                  <div className="flex flex-wrap gap-4 pt-4">
                    {["One-Click Booking", "SEO Engine", "Mobile First", "Custom Copy"].map(tag => (
                      <Badge key={tag} className="bg-white/10 backdrop-blur-md text-white border-white/5">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </PerspectiveCard>
        </div>
      </section>

      {/* THE 12/10 OFFER (Offer Creativity) */}
      <section id="pricing" className="reveal-section py-32 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <Badge className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 mb-4 uppercase tracking-[0.3em]">The No-Brainer</Badge>
            <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter">7-Day Launch or We Pay You.</h2>
          </div>

          <PerspectiveCard>
            <GlassCard className="p-0 overflow-hidden border-white/10 bg-zinc-900/80 glow-indigo scale-[1.02]">
              <div className="grid md:grid-cols-[1.2fr_1fr]">
                <div className="p-8 md:p-12 space-y-8">
                  <div className="space-y-2">
                    <h3 className="text-4xl font-black text-white">UENI Plus</h3>
                    <p className="text-zinc-500 font-medium">The complete business acceleration engine.</p>
                  </div>
                  
                  <div className="grid gap-4">
                    {[
                      { icon: Check, text: "Done-For-You Expert Build", sub: "We handle the design, logic, and SEO." },
                      { icon: Zap, text: "High-Leverage Copywriting", sub: "Written to turn visitors into cash." },
                      { icon: ShieldCheck, text: "Bulletproof 30-Day Guarantee", sub: "Total peace of mind. Risk is on us." },
                      { icon: Infinity, text: "Unlimited Maintenance", sub: "We're your tech team for life." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="mt-1 h-6 w-6 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 flex-shrink-0">
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{item.text}</div>
                          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">{item.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 md:p-12 bg-white flex flex-col justify-center text-black text-center md:text-left">
                  <div className="text-sm font-bold text-zinc-400 line-through mb-1">MSRP: $599 Setup Fee</div>
                  <div className="flex items-baseline justify-center md:justify-start gap-2 mb-2">
                    <span className="text-7xl font-black tracking-tighter">$49</span>
                    <span className="text-zinc-500 font-bold">today</span>
                  </div>
                  <p className="text-sm text-zinc-500 mb-10 font-medium">Then $49/mo. Cancel anytime. No hidden fees. No bullshit.</p>
                  
                  <Button className="w-full h-16 text-xl font-black bg-black text-white hover:bg-zinc-800 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl mb-6">
                    Launch My Business Site <ArrowUpRight className="ml-2 h-5 w-5" />
                  </Button>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400">
                      <Shield className="h-3 w-3 text-emerald-500" /> 100% Risk Free
                    </div>
                    <div className="flex items-center gap-2 animate-pulse text-indigo-500 text-[10px] font-black uppercase tracking-widest">
                      <MousePointer2 className="h-3 w-3" /> {slots} BUILD SLOTS LEFT
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </PerspectiveCard>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-white/5 relative z-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <Zap className="h-6 w-6 text-indigo-500" />
              <span className="text-xl font-black tracking-tighter uppercase">{nicheData.title}</span>
            </div>
            <p className="text-zinc-600 text-sm max-w-xs text-center md:text-left">
              The professional launch platform for local businesses who value their time.
            </p>
          </div>
          <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Audit</a>
          </div>
          <div className="text-zinc-700 text-[10px] font-bold">
            © 2024 UENI LTD. DESIGNED FOR 2030.
          </div>
        </div>
      </footer>
    </main>
  );
}
