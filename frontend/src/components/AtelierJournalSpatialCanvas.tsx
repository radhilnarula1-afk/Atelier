import React from "react";
import { Sparkles, Calendar, BookOpen, Flame, Tag, Check, Pin, CloudRain, Sun, Wind } from "lucide-react";

interface AtelierJournalSpatialCanvasProps {
  onOpenLogModal?: () => void;
  onNavigate?: (tab: string) => void;
}

export default function AtelierJournalSpatialCanvas({
  onOpenLogModal,
  onNavigate,
}: AtelierJournalSpatialCanvasProps) {
  const today = new Date();
  const dayName = today.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  const dateNum = today.getDate();
  const monthName = today.toLocaleDateString("en-US", { month: "short" }).toUpperCase();

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none hidden lg:block z-0">
      
      {/* ─── AMBIENT JOURNAL GRID & SEAM MARKS (EXTENDING FULL LENGTH) ─── */}
      <div className="absolute top-24 inset-x-0 border-t border-dashed border-border/25 pointer-events-none" />
      <div className="absolute top-[480px] inset-x-0 border-t border-dashed border-border/20 pointer-events-none" />
      <div className="absolute top-[800px] inset-x-0 border-t border-dashed border-border/15 pointer-events-none" />
      <div className="absolute top-[1120px] inset-x-0 border-t border-dashed border-border/15 pointer-events-none" />

      {/* ─── 1. TOP HANGING BOOKMARK RIBBONS (SARTORIAL MOBILES) ─── */}
      
      {/* Left Hanging Grosgrain Bookmark Ribbon */}
      <div className="absolute top-0 left-[2.5%] 2xl:left-[4%] flex flex-col items-center animate-ribbon-sway pointer-events-auto group cursor-pointer z-10">
        <div className="w-[1.5px] h-24 bg-gradient-to-b from-foreground/60 via-border/60 to-accent" />
        <div className="relative -mt-0.5 px-3 py-1.5 bg-surface/90 backdrop-blur-md border border-border/60 rounded-full shadow-editorial flex items-center gap-2 group-hover:scale-105 group-hover:border-foreground/40 transition-all duration-300">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-muted-foreground group-hover:text-foreground">
            JOURNAL // ACTIVE
          </span>
        </div>
      </div>

      {/* Right Hanging Aglet: Date & Moon Phase */}
      <div className="absolute top-0 right-[2.5%] 2xl:right-[4%] flex flex-col items-center animate-ribbon-delayed pointer-events-auto group cursor-pointer z-10">
        <div className="w-[1px] h-20 bg-gradient-to-b from-border/80 via-border/40 to-foreground/40" />
        <div className="relative -mt-0.5 px-3 py-1.5 bg-surface/90 backdrop-blur-md border border-border/60 rounded-full shadow-editorial flex items-center gap-2 group-hover:scale-105 group-hover:border-foreground/40 transition-all duration-300">
          <span className="text-[10px]">🌘</span>
          <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-muted-foreground group-hover:text-foreground">
            A/W '26 · ENTRY LOG
          </span>
        </div>
      </div>

      {/* ─── 2. LEFT MARGIN: POLAROID, CANDLE, RULER, PERFUME & WARDROBE CYCLE ─── */}
      
      {/* Element A: Floating Outfit Polaroid Journal Card (Upper Left) */}
      <div 
        onClick={onOpenLogModal}
        className="absolute top-24 left-2 2xl:left-8 z-10 pointer-events-auto cursor-pointer transition-all duration-700 hover:scale-105 hover:rotate-0 -rotate-3 group"
        title="Click to Log Outfit"
      >
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3.5 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift relative">
          
          {/* Brass Paperclip */}
          <div className="absolute -top-3 left-6 w-4 h-8 border-2 border-accent/80 rounded-full rotate-12 pointer-events-none shadow-xs" />

          {/* Polaroid Image Frame */}
          <div className="aspect-[4/3] w-full rounded-xs overflow-hidden bg-muted/40 mb-2.5 relative border border-border/30">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuAarssFS29z-WsnK4WHWwMu1JXCN6-9k3szjK1b18HLjZzYOA_qUt19w8cEK9fSnX_zDHgfLRhgfjTr_y4WuGMUB3lrIyRPHTOHMMc3bOjVkimZu9w2rekip6f07vxlC8O5NBtM58PlgzwbqNzoxLLWAJ98ELS7xZrmrS1kQ9CNupJN5gl4TuzDyUkPMdJkpDsdPcu6tnrRGbmbdHiUw8ax1w2zWzvz4wcWCDN9P-EkG2Y2peAsNhPYvyXNQ5bDBS5HK6fZS8qqm8" 
              alt="Clothes Journal Look" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-background/90 backdrop-blur-xs text-[7px] font-mono uppercase tracking-wider rounded-xs text-foreground font-semibold">
              TODAY'S CUT
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-baseline">
              <span className="text-[10px] font-display font-semibold tracking-wide text-foreground">
                Layered Poplin
              </span>
              <span className="text-[8px] font-mono text-accent font-bold">
                {monthName} {dateNum}
              </span>
            </div>
            <p className="text-[8px] font-mono text-muted-foreground truncate">
              VIBE: Minimalist Chic
            </p>
            <div className="pt-1.5 border-t border-border/30 flex justify-between items-center text-[7.5px] font-mono text-muted-foreground">
              <span>TEMP: 18°C RAIN</span>
              <span className="text-foreground font-semibold group-hover:text-accent transition-colors">+ LOG ENTRY</span>
            </div>
          </div>
        </div>
      </div>

      {/* Element B: Luxury Scented Atelier Candle (Mid Left) */}
      <div className="absolute top-[350px] left-2 2xl:left-8 z-10 pointer-events-auto cursor-pointer group transition-all duration-500 hover:scale-105">
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3.5 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift relative">
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              AMBIANCE 01
            </span>
            <span className="text-xs animate-flame">🕯️</span>
          </div>

          <div className="py-1 space-y-1.5 text-center">
            <div className="border border-border/40 py-2 px-1.5 bg-background/50 rounded-xs">
              <span className="text-[7px] font-mono uppercase tracking-[0.3em] text-muted-foreground block">
                BOUGIE D'ATELIER
              </span>
              <span className="font-display text-[12px] font-bold text-foreground block tracking-wider mt-0.5">
                NO. 07 · AMBRE
              </span>
              <span className="text-[6.5px] font-mono tracking-widest text-muted-foreground block mt-0.5 uppercase">
                CEDARWOOD &amp; CASHMERE
              </span>
            </div>

            <div className="flex justify-between items-center text-[7.5px] font-mono text-muted-foreground pt-1">
              <span>BURN: 60 HOURS</span>
              <span className="text-accent font-semibold">SOY WAX</span>
            </div>
          </div>
        </div>
      </div>

      {/* Element C: Vertical Tailor Seam Ruler (Upper-Mid Left) */}
      <div className="absolute left-2 2xl:left-8 top-[550px] flex flex-col items-start gap-2 opacity-35 hover:opacity-85 transition-opacity duration-300">
        <span className="text-[7.5px] font-mono tracking-widest text-muted-foreground rotate-90 origin-left -translate-y-4">
          ARCHIVE LOG // 2026
        </span>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className={`h-[1px] bg-foreground/40 ${i % 3 === 0 ? "w-4" : "w-2"}`} />
              {i % 3 === 0 && (
                <span className="text-[7px] font-mono text-muted-foreground">WK 0{i + 1}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Element D: Luxury Parfum Specimen Card (NEW - Lower Left, alongside Days 19-25) */}
      <div className="absolute top-[690px] left-2 2xl:left-8 z-10 pointer-events-auto cursor-pointer group transition-all duration-700 hover:scale-105 hover:rotate-0 -rotate-2">
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3.5 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift relative">
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              ESSENCE 02
            </span>
            <span className="text-xs">🧴</span>
          </div>

          <div className="py-1 space-y-1.5 text-center">
            <div className="border border-border/40 py-2 px-1.5 bg-background/50 rounded-xs">
              <span className="text-[7px] font-mono uppercase tracking-[0.3em] text-muted-foreground block">
                EXTRAIT DE PARFUM
              </span>
              <span className="font-display text-[12px] font-bold text-foreground block tracking-wider mt-0.5">
                SANTAL NOIR
              </span>
              <span className="text-[6.5px] font-mono tracking-widest text-muted-foreground block mt-0.5 uppercase">
                FIGUE, THÉ FUMÉ &amp; CUIR
              </span>
            </div>

            <div className="flex justify-between items-center text-[7.5px] font-mono text-muted-foreground pt-1">
              <span>VOL: 50 ML</span>
              <span className="text-accent font-semibold">95% SCENT FIT</span>
            </div>
          </div>
        </div>
      </div>

      {/* Element E: Wardrobe 14-Day Rotation Cycle Card (NEW - Bottom Left, alongside Days 26-31) */}
      <div 
        onClick={() => onNavigate && onNavigate("wardrobe")}
        className="absolute top-[880px] left-2 2xl:left-8 z-10 pointer-events-auto cursor-pointer group transition-all duration-700 hover:scale-105 hover:rotate-0 -rotate-1"
        title="View Wardrobe Rotation"
      >
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3.5 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift">
          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              CYCLE METRICS
            </span>
            <span className="text-[9px] font-mono text-accent font-bold">14 DAYS</span>
          </div>

          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[7.5px] font-mono text-muted-foreground mb-1">
                <span>ROTATION RATE</span>
                <span className="text-foreground font-bold">78%</span>
              </div>
              <div className="w-full h-1 bg-border/40 rounded-full overflow-hidden">
                <div className="h-full bg-accent w-[78%] rounded-full" />
              </div>
            </div>

            <div className="text-[7.5px] font-mono text-muted-foreground space-y-0.5">
              <div className="flex justify-between">
                <span>MOST WORN:</span>
                <span className="text-foreground font-semibold">POPLIN SHIRT (4X)</span>
              </div>
              <div className="flex justify-between">
                <span>IN STORAGE:</span>
                <span className="text-muted-foreground">WOOL TRENCH</span>
              </div>
            </div>

            <div className="pt-1.5 border-t border-border/30 flex justify-between items-center text-[7.5px] font-mono text-muted-foreground">
              <span>ACTIVE: 18 PIECES</span>
              <span className="text-accent font-bold">EXPLORE →</span>
            </div>
          </div>
        </div>
      </div>

      {/* Element F: Tailor's Hem Coordinate Notation (Bottom-Leftmost) */}
      <div className="absolute top-[1070px] left-4 2xl:left-10 flex flex-col items-start gap-1 opacity-35 hover:opacity-80 transition-opacity duration-300">
        <span className="text-[7.5px] font-mono tracking-[0.25em] text-muted-foreground uppercase">
          + HEMLINE: CLEAN FINISH
        </span>
        <span className="text-[7.5px] font-mono tracking-[0.25em] text-muted-foreground uppercase">
          + ATELIER SEWING PROTOCOL
        </span>
        <div className="w-16 h-[1px] bg-border/60 mt-1" />
      </div>

      {/* ─── 3. RIGHT MARGIN: STYLING FORMULA, WAX SEAL, VIBES, BOOTS, WEATHER & RECAP ─── */}
      
      {/* Element G: Stylist Formula Specimen Note (Upper Right) */}
      <div 
        onClick={() => onNavigate && onNavigate("recommend")}
        className="absolute top-28 right-2 2xl:right-8 z-10 pointer-events-auto cursor-pointer transition-all duration-700 hover:scale-105 hover:rotate-0 rotate-2 group"
        title="View Styling Coordinates"
      >
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3.5 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift relative">
          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              STYLING FORMULA
            </span>
            <span className="text-[9px] text-muted-foreground group-hover:text-foreground transition-colors">
              📌
            </span>
          </div>

          <div className="space-y-1.5 text-[8px] font-mono text-muted-foreground mb-2.5">
            <div className="flex items-center gap-1.5 text-foreground">
              <span className="w-2.5 h-2.5 rounded-xs border border-accent flex items-center justify-center text-[7px] text-accent">✓</span>
              <span className="truncate">Oversized Blazer</span>
            </div>
            <div className="flex items-center gap-1.5 text-foreground">
              <span className="w-2.5 h-2.5 rounded-xs border border-accent flex items-center justify-center text-[7px] text-accent">✓</span>
              <span className="truncate">Poplin Button-Down</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-xs border border-border flex items-center justify-center text-[7px]">✓</span>
              <span className="truncate">Leather Tote Bag</span>
            </div>
          </div>

          <div className="pt-2 border-t border-border/30 flex justify-between items-baseline">
            <span className="text-[8px] font-mono text-muted-foreground">HARMONY</span>
            <span className="text-[9px] font-mono font-bold text-accent">97% MATCH</span>
          </div>
        </div>
      </div>

      {/* Element H: Vintage Atelier Embossed Wax Seal Badge (Mid-Upper Right) */}
      <div className="absolute top-[320px] right-2 2xl:right-8 z-10 pointer-events-auto cursor-pointer group transition-all duration-500 hover:scale-105">
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-accent/60 bg-accent/10 flex items-center justify-center relative shadow-inner group-hover:rotate-12 transition-transform duration-500 shrink-0">
            <div className="w-7 h-7 rounded-full border border-dashed border-accent/70 flex items-center justify-center">
              <span className="font-display text-[10px] font-bold text-accent">A</span>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-foreground font-semibold">
              VERIFIED LOG
            </span>
            <span className="text-[7.5px] font-mono text-muted-foreground">
              CURATED ARCHIVE
            </span>
            <span className="text-[7px] font-mono text-accent mt-0.5">
              AUTUMN / 2026
            </span>
          </div>
        </div>
      </div>

      {/* Element I: Journal Vibes & Tone Palette Chip (Mid Right) */}
      <div className="absolute top-[440px] right-2 2xl:right-8 z-10 pointer-events-auto cursor-pointer group transition-transform duration-500 hover:scale-105">
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3 shadow-editorial transition-all duration-300 group-hover:border-foreground/40">
          <div className="flex justify-between items-center mb-1.5 pb-1 border-b border-border/30">
            <span className="text-[7.5px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              DAILY VIBES
            </span>
            <span className="text-[8px] text-accent font-mono font-semibold">
              CALM
            </span>
          </div>

          <div className="flex items-center gap-1.5 mb-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#E8DFD8] border border-border" title="Ecru Silk" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#3B3A36] border border-border" title="Espresso Wool" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#A28B71] border border-border" title="Raw Camel" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#5E6B5D] border border-border" title="Sage Linen" />
            <span className="text-[7.5px] font-mono text-muted-foreground pl-1">
              MOOD TONES
            </span>
          </div>

          <p className="text-[7.5px] font-mono text-muted-foreground italic leading-tight">
            "Gentle overcast. Tailored silhouettes meet quiet comfort."
          </p>
        </div>
      </div>

      {/* Element J: Luxury Footwear Specimen Card (NEW - Lower Right, alongside Days 19-25) */}
      <div 
        onClick={() => onNavigate && onNavigate("wardrobe")}
        className="absolute top-[620px] right-2 2xl:right-8 z-10 pointer-events-auto cursor-pointer transition-all duration-700 hover:scale-105 hover:rotate-0 rotate-2 group"
        title="View Footwear Archive"
      >
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3.5 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift">
          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              FOOTWEAR 05
            </span>
            <span className="text-[8px] font-mono text-accent font-bold">
              98% SYNC
            </span>
          </div>

          <div className="aspect-[4/3] w-full rounded-xs overflow-hidden bg-muted/40 mb-2 relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvQ5-NpTUg2cM1qpTAZw8hQ5OZcs30KdcF7ypZtrtgBRjvwrI_-EQcMWlSdqeKfvyiawXlI6bRDwoAJA7QaG3Wle_XtuoDXLkQ0MMj2vvApuvoDw7IkUUbFa6UZQV6wngEXlayMXMI8LrgUJfZiUusxrXvcsM0z4aD5MG_bYtMOjlvH-P74Ye79rAom1VCWO8cWNR3FXm4llumW5NLpX6lc9bVXGzY-b9NBcso52P927CyPn20ryJHwRyFXEiN_lwLgphPlmLqNc6u" 
              alt="Matte Calfskin Ankle Boot" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-background/85 backdrop-blur-xs text-[7px] font-mono uppercase tracking-wider rounded-xs text-foreground">
              WATERPROOF
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-[9px] font-semibold tracking-wide uppercase text-foreground">
              CALFSKIN BOOT
            </span>
            <span className="text-[8px] font-mono text-muted-foreground">
              $950
            </span>
          </div>
        </div>
      </div>

      {/* Element K: Climate & Weather Forecast Sync Card (NEW - Bottom Right, alongside Days 26-31) */}
      <div className="absolute top-[840px] right-2 2xl:right-8 z-10 pointer-events-auto cursor-pointer group transition-all duration-500 hover:scale-105">
        <div className="w-40 2xl:w-44 bg-surface/90 backdrop-blur-md border border-border/60 rounded-sm p-3.5 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift">
          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              CLIMATE FORECAST
            </span>
            <span className="text-[8px] text-accent font-mono font-bold">PARIS</span>
          </div>

          <div className="space-y-1.5 text-[7.5px] font-mono text-muted-foreground mb-2">
            <div className="flex justify-between items-center text-foreground">
              <span>THU 15</span>
              <span>17°C · OVERCAST</span>
            </div>
            <div className="flex justify-between items-center text-accent">
              <span>FRI 16</span>
              <span>15°C · DRIZZLE</span>
            </div>
            <div className="flex justify-between items-center text-foreground">
              <span>SAT 17</span>
              <span>19°C · CRISP SUN</span>
            </div>
          </div>

          <div className="pt-1.5 border-t border-border/30 text-[7px] font-mono text-muted-foreground italic">
            REC: Gabardine Trench + Ankle Boots
          </div>
        </div>
      </div>

      {/* Element L: Monthly Style Milestone Badge (Bottom-Rightmost) */}
      <div className="absolute top-[1020px] right-2 2xl:right-8 pointer-events-auto cursor-pointer group transition-transform duration-500 hover:scale-105">
        <div className="flex items-center gap-2 bg-surface/85 backdrop-blur-md border border-border/60 px-3 py-1.5 rounded-full shadow-soft text-[8px] font-mono text-muted-foreground group-hover:border-foreground/40 group-hover:text-foreground">
          <span>✨</span>
          <span className="tracking-widest uppercase">OCT RECAP: 18 LOOKS</span>
          <span className="text-accent font-bold">96% SYNC</span>
        </div>
      </div>

      {/* Subtle Animation Keyframes */}
      <style>{`
        @keyframes ribbon-sway {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(7px); }
        }
        @keyframes ribbon-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        @keyframes flame {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.95; }
          25% { transform: scale(1.08) rotate(-2deg); opacity: 0.85; }
          50% { transform: scale(0.95) rotate(1deg); opacity: 1; }
          75% { transform: scale(1.05) rotate(2deg); opacity: 0.9; }
        }
        .animate-ribbon-sway { animation: ribbon-sway 4.8s ease-in-out infinite; }
        .animate-ribbon-delayed { animation: ribbon-delayed 5.8s ease-in-out infinite 0.9s; }
        .animate-flame { animation: flame 2.4s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
