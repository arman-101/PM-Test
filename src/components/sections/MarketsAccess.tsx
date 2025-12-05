import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import Image from "next/image";

export function MarketsAccess() {
  const features = [
    {
      title: "$0 Deposit Fees",
      icon: "/images/1-fees.png",
    },
    {
      title: "Spreads from 0.0 pips",
      icon: "/images/2-spread.png",
    },
    {
      title: "Secure Funds",
      icon: "/images/3-secure.png",
    },
  ];

  const markets = [
    {
      title: "Forex",
      description: "Trade the world's largest financial market. Access deep liquidity, tight spreads, and constant opportunity across major and minor currency pairs.",
      icon: "/images/1-forex.png",
    },
    {
      title: "Stocks",
      description: "From Wall Street to global tech leaders, follow the world's leading companies and react to market moves in real time.",
      icon: "/images/2-stocks.png",
    },
    {
      title: "Indices",
      description: "Trade major global indices with deep liquidity, precise execution, and competitive spreads across key markets.",
      icon: "/images/3-indices.png",
    },
    {
      title: "Commodities",
      description: "Tap into global demand and supply trends by trading essential resources such as oil, gas, and agricultural products.",
      icon: "/images/4-commodities.png",
    },
  ];

  return (
    <Section className="bg-gradient-to-br from-gray-900 via-red-950 to-black text-white">
      <Container>
        <div className="text-center max-w-4xl mx-auto space-y-6 mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold">
            Access <span className="text-red-500">17,000+</span><br />
            markets all in one
          </h2>
          <p className="text-xl text-gray-300">
            Trade forex, shares, indices, and commodities with competitive spreads, deep liquidity, and seamless execution.
          </p>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {features.map((feature, i) => (
            <div
              key={i}
              className="px-8 py-4 rounded-full border-2 border-red-500 bg-red-500/10 backdrop-blur-sm flex items-center gap-3"
              style={{
                boxShadow: '0 0 20px rgba(220, 38, 38, 0.6), 0 0 40px rgba(220, 38, 38, 0.4), 0 0 60px rgba(220, 38, 38, 0.2), inset 0 0 20px rgba(220, 38, 38, 0.1)'
              }}
            >
              <Image 
                src={feature.icon} 
                alt={feature.title}
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="font-medium text-lg">{feature.title}</span>
            </div>
          ))}
        </div>

        {/* Markets Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {markets.map((market, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl bg-white text-gray-900 transition-all hover:scale-105 flex flex-col"
            >
              <div className="mb-6">
                <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center p-3">
                  <Image 
                    src={market.icon} 
                    alt={market.title}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                {market.title}
              </h3>
              <p className="text-base leading-relaxed text-gray-600 flex-grow">
                {market.description}
              </p>
              <button className={`mt-auto w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                i === 2 
                  ? 'bg-red-600 hover:bg-red-700' 
                  : 'bg-gray-200 hover:bg-gray-300'
              }`}>
                <svg 
                  className={`w-6 h-6 ${i === 2 ? 'text-white' : 'text-gray-400'}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

