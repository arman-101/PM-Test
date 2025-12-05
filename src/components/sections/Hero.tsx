import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Red Gradient Background - Smooth blended */}
      <div 
        className="absolute inset-0 h-[750px] lg:h-[850px]"
        style={{
          background: 'linear-gradient(to right, #320002 0%, #900006 50%, #ED1D25 100%)'
        }}
      />

      <Container className="relative pt-32 pb-0 lg:pt-40">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <div className="text-white space-y-8 relative z-20">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Trade Forex<br />
              with Premier<br />
              Markets
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 max-w-lg">
              Access global markets with advanced trading tools, competitive spreads, and institutional grade execution.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-50 rounded-full">
                Start Trading
              </Button>
              <Button size="lg" variant="ghost" className="text-white border-2 border-white hover:bg-white/10 rounded-full">
                Try Demo Account
              </Button>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end items-end h-[500px] lg:h-[600px] z-10">
            <div className="relative">
              <Image 
                src="/images/phone.png" 
                alt="Trading app on phone" 
                width={400}
                height={800}
                className="w-auto h-[450px] lg:h-[550px] object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </Container>

      {/* Curved White Background Section */}
      <div className="relative -mt-20 lg:-mt-24">
        {/* Curved top edge - smoother curve */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <svg 
            viewBox="0 0 1440 120" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            className="w-full"
            preserveAspectRatio="none"
            style={{ height: '120px' }}
          >
            <path 
              d="M0 120C0 120 360 20 720 20C1080 20 1440 120 1440 120L1440 120L0 120Z" 
              fill="white"
            />
          </svg>
        </div>

        {/* White background with ticker */}
        <div className="bg-white pt-5 pb-8 relative z-20">
          <Container>
            <div className="w-full">
              <Image 
                src="/images/frame.png" 
                alt="Live market prices" 
                width={1200}
                height={120}
                className="w-full h-auto"
                priority
              />
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}

