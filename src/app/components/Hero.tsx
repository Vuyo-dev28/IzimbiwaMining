import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';

export function Hero() {
  return (
    <div className="relative bg-gray-900 h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1760568787655-247d67618f37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbmclMjB0cnVjayUyMGVxdWlwbWVudCUyMGNvbnN0cnVjdGlvbiUyMHNpdGV8ZW58MXx8fHwxNzcyMDEyMjE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Mining Equipment"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60"></div>
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          AFRICA'S BEST<br /> MINING HUB
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
          Operating a diversified and high-quality portfolio of assets with near-term growth prospects across the continent.<br />
          Creating significant value for stakeholders through responsible mining.
        </p>
        <Button 
          size="lg" 
          className="bg-[#5b9bb5] hover:bg-[#4a8aa4] text-white px-8 py-6 text-base font-medium"
        >
          FIND OUT MORE
        </Button>
      </div>
    </div>
  );
}