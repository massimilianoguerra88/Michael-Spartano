import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import bgImage from "@assets/unnamed_1771316738230.jpg";

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="relative min-h-screen w-full overflow-hidden bg-[#05101a]"
    >
      <Navigation />
      
      {/* Background Image - Static, no animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Mobile: cornice a metà dimensione, centrata */}
        <div
          className="absolute inset-0 w-full h-full block md:hidden"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'auto 64%',
            backgroundPosition: '84% center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        {/* Mobile: gradient top to mask dark bar */}
        <div
          className="absolute top-0 left-0 w-full block md:hidden pointer-events-none"
          style={{
            height: '20%',
            background: 'linear-gradient(to bottom, #05101a 0%, #05101a 40%, transparent 100%)',
          }}
        />
        {/* Mobile: gradient bottom to mask dark bar */}
        <div
          className="absolute bottom-0 left-0 w-full block md:hidden pointer-events-none"
          style={{
            height: '20%',
            background: 'linear-gradient(to top, #05101a 0%, #05101a 40%, transparent 100%)',
          }}
        />
        {/* Desktop: immagine che copre tutto */}
        <div
          className="absolute inset-0 w-full h-full hidden md:block"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        
        {/* Subtle Texture Overlay */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat opacity-[0.3]" />
        
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <main className="relative z-10 flex-1 w-full min-h-screen">
        {/* Content can go here if needed */}
      </main>
    </motion.div>
  );
}
