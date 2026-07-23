import Hero from '@/component/Hero';
import Scene from '@/component/Scene';
import AuroraBackground from '@/component/AuroraBackground'; 
import CreativeSkills from '@/component/CreativeSkills';
import Services from '@/component/Services';
import StatsCounter from '@/component/StatsCounter';
import XcodersBrand from '@/component/XcodersBrand';



export default function Home() {
  return (
    <main className="bg-[#383535] text-white overflow-x-hidden relative">
      
     
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AuroraBackground /> 
                 
      </div>

      <div className="relative z-10">
        <Hero />
        <StatsCounter />
        <CreativeSkills />
        <Services />
        <XcodersBrand />
      </div>

    </main>
  );
}