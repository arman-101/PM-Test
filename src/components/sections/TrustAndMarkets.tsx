import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import Image from "next/image";

export function TrustAndMarkets() {
  const tabs = ["Most Traded", "Commodities", "Indices", "Cryptocurrencies", "Shares", "ETFs"];
  
  const cryptos = [
    { name: "BTC", fullName: "Bitcoin", price: "₱ 524.0", change: "+3.25%" },
    { name: "BTC", fullName: "Bitcoin", price: "₱ 524.0", change: "+3.25%" },
    { name: "BTC", fullName: "Bitcoin", price: "₱ 524.0", change: "+3.25%" },
    { name: "BTC", fullName: "Bitcoin", price: "₱ 524.0", change: "+3.25%" },
    { name: "ETH", fullName: "Ethereum", price: "₱ 524.0", change: "+3.25%" },
  ];

  return (
    <Section className="bg-white">
      <Container>
        {/* Trust Section - Top White Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16 items-start">
          <div className="space-y-6">
            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900">
              Join <span className="text-red-600">50,000+</span> traders who trust us
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-lg text-gray-600">
              Experience advanced trading tools, transparent and competitive pricing, lightning-fast execution, and dedicated support trusted by traders worldwide.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white rounded-lg">
                Start Trading
              </Button>
              <Button size="lg" variant="outline" className="border-red-600 text-red-600 hover:bg-red-50 rounded-lg">
                Try Demo Account
              </Button>
            </div>
          </div>
        </div>

        {/* Red Banner Section */}
        <div className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 rounded-3xl overflow-hidden mb-24">
          <div className="grid lg:grid-cols-2 gap-8 items-center p-8 lg:p-12">
            {/* Left - Image */}
            <div className="relative">
              <Image 
                src="/images/3.5-image.png" 
                alt="Trader with glowing euro symbols - Everything you need to trade the markets"
                width={600}
                height={400}
                className="w-full h-auto object-contain"
              />
            </div>
            
            {/* Right - Text and Button */}
            <div className="text-white space-y-6">
              <h3 className="text-4xl lg:text-5xl font-bold">
                Everything you need to trade the markets
              </h3>
              <button 
                className="px-8 py-4 bg-red-900 hover:bg-red-950 text-white font-medium rounded-lg transition-colors"
                style={{
                  boxShadow: '0 0 20px rgba(251, 146, 60, 0.6), 0 0 40px rgba(251, 146, 60, 0.4)'
                }}
              >
                Explore Accounts
              </button>
            </div>
          </div>
        </div>

        {/* Our Markets Section */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold">Our Markets</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay informed with the data that matters, on 17,000+ markets. Get the latest news, trader sentiment, spreads, price action and much more.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {tabs.map((tab, i) => (
              <button
                key={i}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  i === 0
                    ? 'bg-red-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 border border-gray-300 hover:border-red-600 hover:text-red-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Markets Display */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left - Crypto List */}
            <div className="space-y-3">
              {cryptos.map((crypto, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-2xl flex items-center justify-between ${
                    i === 0 ? 'bg-red-600 text-white' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      i === 0 ? 'bg-white/20' : 'bg-orange-400'
                    }`}>
                      <span className="text-xl">{crypto.name === 'BTC' ? '₿' : 'Ξ'}</span>
                    </div>
                    <div>
                      <div className="font-bold">{crypto.name}</div>
                      <div className={`text-sm ${i === 0 ? 'text-white/70' : 'text-gray-500'}`}>
                        {crypto.fullName}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{crypto.price}</div>
                    <div className={`text-sm ${i === 0 ? 'text-green-300' : 'text-green-600'}`}>
                      {crypto.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Center - Chart */}
            <div className="lg:col-span-2 bg-gradient-to-br from-red-50 to-red-100 rounded-3xl p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900">Gold</h3>
                  <p className="text-gray-600">XAUUSD</p>
                </div>
                <div className="text-right space-y-2">
                  <div className="flex gap-4">
                    <div className="bg-red-600 text-white px-6 py-3 rounded-lg">
                      <div className="text-sm">Buy</div>
                      <div className="text-xl font-bold">3773.31 ↘</div>
                    </div>
                    <div className="bg-white text-gray-900 px-6 py-3 rounded-lg">
                      <div className="text-sm">Sell</div>
                      <div className="text-xl font-bold">3773.61 ↗</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart Placeholder */}
              <div className="relative h-64 bg-white/50 rounded-2xl p-4">
                <svg className="w-full h-full" viewBox="0 0 800 200">
                  <path
                    d="M 0 150 Q 100 100 200 120 T 400 80 T 600 100 T 800 70"
                    stroke="#DC2626"
                    strokeWidth="3"
                    fill="none"
                  />
                  <path
                    d="M 0 150 Q 100 100 200 120 T 400 80 T 600 100 T 800 70 L 800 200 L 0 200 Z"
                    fill="url(#gradient)"
                    opacity="0.2"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#DC2626" stopOpacity="0.8"/>
                      <stop offset="100%" stopColor="#DC2626" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                </svg>
                {/* Time Period Buttons */}
                <div className="absolute bottom-4 right-4 flex gap-2">
                  {["1d", "1h", "4h", "1m", "5m", "15m", "30m", "1w"].map((period) => (
                    <button
                      key={period}
                      className="w-10 h-10 rounded-full bg-black text-white text-xs font-medium hover:bg-gray-800"
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center mt-6">
                <div className="flex gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Buyer:</span>
                    <span className="font-bold ml-2">66.95%</span>
                    <span className="text-green-600 ml-1">High: 3786.58</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Seller:</span>
                    <span className="font-bold ml-2">66.95%</span>
                    <span className="text-red-600 ml-1">High: 3786.58</span>
                  </div>
                </div>
                <button className="text-red-600 font-medium flex items-center gap-2">
                  Browse all markets
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

