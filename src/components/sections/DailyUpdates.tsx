import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function DailyUpdates() {
  return (
    <Section className="bg-gray-50">
      <Container>
        <div className="flex justify-between items-center mb-12">
          <div>
            <p className="text-red-600 font-medium mb-2">Daily Updates</p>
            <h2 className="text-4xl lg:text-5xl font-bold">
              Everything you need to trade the markets
            </h2>
          </div>
          <button className="text-red-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
            View all
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* News Article Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className="aspect-video bg-gray-200 relative">
              {/* News image placeholder */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
                <span className="text-6xl">🏛️</span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="text-sm text-gray-500">03 October 2025</div>
              <h3 className="text-xl font-bold text-gray-900 leading-tight">
                Gulf markets end mixed on Ukraine ceasefire hopes, tariff fears
              </h3>
              <p className="text-gray-600">
                Stock markets in the Gulf ended mixed on Wednesday, buoyed by Ukraine&apos;s readiness to support a proposal for...
              </p>
              <button className="text-red-600 font-medium hover:text-red-700">
                Read more
              </button>
            </div>
          </div>

          {/* Video Card */}
          <div className="lg:col-span-2 bg-black rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow relative group">
            <div className="aspect-video relative">
              {/* Video thumbnail */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <div className="relative">
                  {/* Laptop mockup */}
                  <div className="w-full max-w-2xl bg-gray-700 rounded-lg p-2">
                    <div className="aspect-video bg-red-600 rounded flex items-center justify-center text-white">
                      <div className="text-center space-y-4">
                        <div className="text-2xl font-bold">Trade CFDs<br />with Premier<br />Markets</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Play button */}
                  <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors hover:scale-110">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Market Analysis Card */}
          <div className="lg:col-span-3 bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className="grid md:grid-cols-2 gap-8 p-8 items-center">
              <div className="space-y-4 text-white">
                <h3 className="text-3xl font-bold">
                  Premier Market - Market Cap Weighted PR (BKP)
                </h3>
                <p className="text-gray-300 text-lg">
                  Stay ahead of the latest tech trends with our algorithmically selected portfolio of the 15 top tech stocks each month.
                </p>
                <div className="flex gap-4 text-sm text-gray-400">
                  <span>Google</span>
                  <span>Trending</span>
                  <span>investing.com</span>
                </div>
              </div>
              
              {/* Phone mockup */}
              <div className="relative">
                <div className="aspect-[9/16] max-w-xs mx-auto bg-gradient-to-br from-gray-800 to-black rounded-[2.5rem] p-3 shadow-2xl">
                  <div className="w-full h-full bg-gray-900 rounded-[2rem] flex items-center justify-center">
                    <span className="text-6xl">📱</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

