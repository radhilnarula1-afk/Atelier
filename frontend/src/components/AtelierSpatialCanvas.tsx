import React from "react";

interface AtelierSpatialCanvasProps {
  onNavigate?: (tab: string) => void;
}

export default function AtelierSpatialCanvas({ onNavigate }: AtelierSpatialCanvasProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none hidden xl:block z-0">
      
      {/* ─── AMBIENT TAILOR SEAM GUIDELINES (FAINT CHALK GRID) ─── */}
      <div className="absolute top-28 inset-x-0 border-t border-dashed border-border/25 pointer-events-none" />
      <div className="absolute top-[480px] inset-x-0 border-t border-dashed border-border/15 pointer-events-none" />
      <div className="absolute top-[760px] inset-x-0 border-t border-dashed border-border/20 pointer-events-none" />

      {/* ─── 1. TOP HANGING ATELIER PENDANTS (QUIET SARTORIAL MOBILES) ─── */}
      
      {/* Left Hanging Aglet: Atelier Seal */}
      <div className="absolute top-0 left-[2.5%] 2xl:left-[4.5%] flex flex-col items-center animate-bob-slow pointer-events-auto group cursor-pointer z-10">
        <div className="w-[1px] h-20 bg-gradient-to-b from-border/80 via-border/40 to-foreground/30" />
        <div className="relative -mt-0.5 px-3 py-1.5 bg-surface/85 backdrop-blur-md border border-border/60 rounded-full shadow-editorial flex items-center gap-2 group-hover:scale-105 group-hover:border-foreground/30 transition-all duration-300">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-muted-foreground group-hover:text-foreground">
            A · AI COUTURE
          </span>
        </div>
      </div>

      {/* Right Hanging Aglet: Atmosphere Coordinates */}
      <div className="absolute top-0 right-[2.5%] 2xl:right-[4.5%] flex flex-col items-center animate-bob-delayed pointer-events-auto group cursor-pointer z-10">
        <div className="w-[1px] h-24 bg-gradient-to-b from-border/80 via-border/40 to-foreground/30" />
        <div className="relative -mt-0.5 px-3 py-1.5 bg-surface/85 backdrop-blur-md border border-border/60 rounded-full shadow-editorial flex items-center gap-2 group-hover:scale-105 group-hover:border-foreground/30 transition-all duration-300">
          <span className="text-[10px] text-muted-foreground">🧷</span>
          <span className="text-[9px] uppercase tracking-[0.2em] font-mono text-muted-foreground group-hover:text-foreground">
            PARIS // 48.85°N
          </span>
        </div>
      </div>

      {/* ─── 2. LEFT MARGIN: GARMENTS, RULER & LUXURY WATCH ─── */}
      
      {/* Floating Card Top-Left: Poplin Garment Specimen */}
      <div 
        onClick={() => onNavigate && onNavigate("wardrobe")}
        className="absolute top-24 left-2 2xl:left-8 z-10 pointer-events-auto cursor-pointer transition-all duration-700 hover:scale-105 hover:rotate-0 -rotate-3 group"
      >
        <div className="w-40 2xl:w-44 bg-surface/85 backdrop-blur-md border border-border/60 rounded-sm p-3 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift">
          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              SPECIMEN 01
            </span>
            <span className="text-[9px] text-muted-foreground group-hover:text-foreground transition-colors">
              ✂
            </span>
          </div>

          <div className="aspect-[4/3] w-full rounded-xs overflow-hidden bg-muted/40 mb-2 relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuAarssFS29z-WsnK4WHWwMu1JXCN6-9k3szjK1b18HLjZzYOA_qUt19w8cEK9fSnX_zDHgfLRhgfjTr_y4WuGMUB3lrIyRPHTOHMMc3bOjVkimZu9w2rekip6f07vxlC8O5NBtM58PlgzwbqNzoxLLWAJ98ELS7xZrmrS1kQ9CNupJN5gl4TuzDyUkPMdJkpDsdPcu6tnrRGbmbdHiUw8ax1w2zWzvz4wcWCDN9P-EkG2Y2peAsNhPYvyXNQ5bDBS5HK6fZS8qqm8" 
              alt="Poplin Shirt" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-background/85 backdrop-blur-xs text-[7px] font-mono uppercase tracking-wider rounded-xs text-foreground">
              100% COTTON
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-[9px] font-semibold tracking-wide uppercase text-foreground">
              POPLIN SHIRT
            </span>
            <span className="text-[8px] font-mono text-muted-foreground">
              ARCHIVE
            </span>
          </div>
        </div>
      </div>

      {/* Tailor's Vertical Ruler in Left Margin */}
      <div className="absolute left-2 2xl:left-8 top-[360px] flex flex-col items-start gap-2 opacity-35 hover:opacity-85 transition-opacity duration-300">
        <span className="text-[7.5px] font-mono tracking-widest text-muted-foreground rotate-90 origin-left -translate-y-4">
          TENSION: 120/2
        </span>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <div className={`h-[1px] bg-foreground/40 ${i % 3 === 0 ? "w-4" : "w-2"}`} />
              {i % 3 === 0 && (
                <span className="text-[7px] font-mono text-muted-foreground">0{i}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Card Lower-Left: Chronograph Luxury Watch Specimen */}
      <div 
        onClick={() => onNavigate && onNavigate("recommend")}
        className="absolute top-[490px] left-2 2xl:left-8 z-10 pointer-events-auto cursor-pointer transition-all duration-700 hover:scale-105 hover:rotate-0 -rotate-2 group"
      >
        <div className="w-40 2xl:w-44 bg-surface/85 backdrop-blur-md border border-border/60 rounded-sm p-3 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift">
          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              HOROLOGY 03
            </span>
            <span className="text-[9px] text-muted-foreground group-hover:text-foreground transition-colors">
              ⌚
            </span>
          </div>

          <div className="aspect-[4/3] w-full rounded-xs overflow-hidden bg-muted/40 mb-2 relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnls2t9Se62niyXLUU6DsyGUaGrS1Jnkn_CXfbXAsaMj8QHvrfbBCpcCfukcn9sk0cEBOO1OVGAIvxJ9XmF2vQPZ5fkb04fe25TTO-IMFM1e-cxiVZHpC67LIMiCm0i7_WKiYQuUdsxGQKkBTNzAImTtsVWrLs0pe4AByMHVZJuq16aREbmbWBU7FX3SLVpdRsqqeNSGtgWyMP19e4bCvhRairtkUIht8fF7-OnVYi2zGjud_Wn6qK2IGufvprr9l9vw5wT-6S1vd1" 
              alt="Chrono Archive Watch" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-background/85 backdrop-blur-xs text-[7px] font-mono uppercase tracking-wider rounded-xs text-foreground">
              CALIBER 40
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-[9px] font-semibold tracking-wide uppercase text-foreground">
              CHRONO ARCHIVE
            </span>
            <span className="text-[8px] font-mono text-muted-foreground">
              $890
            </span>
          </div>
        </div>
      </div>

      {/* ─── 3. RIGHT MARGIN: BAG, COLOR CHIP & SUNGLASSES ─── */}
      
      {/* Floating Card Top-Right: Luxury Leather Tote Specimen */}
      <div 
        onClick={() => onNavigate && onNavigate("wardrobe")}
        className="absolute top-28 right-2 2xl:right-8 z-10 pointer-events-auto cursor-pointer transition-all duration-700 hover:scale-105 hover:rotate-0 rotate-2 group"
      >
        <div className="w-40 2xl:w-44 bg-surface/85 backdrop-blur-md border border-border/60 rounded-sm p-3 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift">
          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              ACCENT 02
            </span>
            <span className="text-[8px] font-mono text-accent font-bold">
              96% HARMONY
            </span>
          </div>

          <div className="aspect-[4/3] w-full rounded-xs overflow-hidden bg-muted/40 mb-2 relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWbvpYqxBfAMQJ-JlIaELm2AZ34pYU3gNLsvINdADcvAM57ZeynOihwltxGrERecksg8U2NAMauPXDLhjvkTywWkBp7kqFdGVgiKaXQv53_g2cBcgj5NI5qPPed90UxlwWiKWlGbvTCeZZNiR_DxRZVBYSxWLVHfnwui42-XGo1OHZKkai-hdA9WldheT47IvbPDwyiI9N7bDB5j5sHriJpbHLsVED8KLvfY-5sn_alAbWZsOIhVjJpmsFBpeavgXyvn3zNU_SYD9A" 
              alt="Archive Leather Tote" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-background/85 backdrop-blur-xs text-[7px] font-mono uppercase tracking-wider rounded-xs text-foreground">
              COGNAC GRAIN
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-[9px] font-semibold tracking-wide uppercase text-foreground">
              ARCHIVE TOTE
            </span>
            <span className="text-[8px] font-mono text-muted-foreground">
              VIEW →
            </span>
          </div>
        </div>
      </div>

      {/* Floating Swatch Palette Chip in Right Margin */}
      <div className="absolute top-[375px] right-2 2xl:right-8 pointer-events-auto cursor-pointer group transition-transform duration-500 hover:scale-105">
        <div className="flex items-center gap-2 bg-surface/85 backdrop-blur-md border border-border/60 px-3 py-1.5 rounded-full shadow-soft group-hover:border-foreground/40">
          <div className="w-2.5 h-2.5 rounded-full bg-[#E5D7C5] border border-border" title="Warm Oatmeal" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#2B2A27] border border-border" title="Charcoal" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#8E7960] border border-border" title="Cognac" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#B89758] border border-border" title="18K Gold" />
          <span className="text-[8px] font-mono tracking-widest text-muted-foreground pl-1">
            PALETTE
          </span>
        </div>
      </div>

      {/* Floating Card Lower-Right: Acetate Frame Sunglasses Specimen */}
      <div 
        onClick={() => onNavigate && onNavigate("recommend")}
        className="absolute top-[440px] right-2 2xl:right-8 z-10 pointer-events-auto cursor-pointer transition-all duration-700 hover:scale-105 hover:rotate-0 rotate-3 group"
      >
        <div className="w-40 2xl:w-44 bg-surface/85 backdrop-blur-md border border-border/60 rounded-sm p-3 shadow-editorial transition-all duration-300 group-hover:border-foreground/40 group-hover:shadow-lift">
          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-border/30">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              OPTICAL 04
            </span>
            <span className="text-[9px] text-muted-foreground group-hover:text-foreground transition-colors">
              🕶
            </span>
          </div>

          <div className="aspect-[4/3] w-full rounded-xs overflow-hidden bg-muted/40 mb-2 relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxGZZfGf_azuHgGQuq872m5a8xbAr3bNOjGTHyisyjpnihizOJnt46lQdbLgdj0wg1D2YhqyU9t-TpDI-K954SjBXlx-hY3BQ9usS55hNdOk2YH_Ifgy5_zKDcla0obNdVMeQttf0QY2e_H9qVWh28UdFa27UkM9sYuqxD3WLUdnsn8-3unIdFEJGjE9RmAvcVm9VZZn9_U_ChKgmDyXe4ykVgzPOLqnyq6tRXuLlRVvz7TSC5WFfQJWezHyQwvkJSGu7t5kUg7gQt" 
              alt="Acetate Frame Sunglasses" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-background/85 backdrop-blur-xs text-[7px] font-mono uppercase tracking-wider rounded-xs text-foreground">
              UV400 CAT. 3
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-[9px] font-semibold tracking-wide uppercase text-foreground">
              ACETATE FRAME
            </span>
            <span className="text-[8px] font-mono text-muted-foreground">
              $310
            </span>
          </div>
        </div>
      </div>

      {/* Floating 18K Gold Cuff Accent Chip: Bottom-Right */}
      <div className="absolute top-[650px] right-3 2xl:right-10 pointer-events-auto cursor-pointer group transition-transform duration-500 hover:scale-105">
        <div className="flex items-center gap-2 bg-surface/80 backdrop-blur-md border border-border/50 px-3 py-1 rounded-full shadow-soft text-[8px] font-mono text-muted-foreground group-hover:text-foreground">
          <span>✨</span>
          <span className="tracking-widest uppercase">18K STRUCTURED CUFF</span>
          <span className="text-accent font-bold">$420</span>
        </div>
      </div>

      {/* Subtle Animation Keyframes */}
      <style>{`
        @keyframes bob-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
        @keyframes bob-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(11px); }
        }
        .animate-bob-slow { animation: bob-slow 4.5s ease-in-out infinite; }
        .animate-bob-delayed { animation: bob-delayed 5.5s ease-in-out infinite 0.8s; }
      `}</style>
    </div>
  );
}
