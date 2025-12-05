import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function FeaturesGrid() {
  const features = [
    {
      title: "Charting tools and indicators",
      description: "Sharpen your analysis with an array of intuitive charts, drawing tools and 100+ indicators.",
      icon: "📊",
      position: "top-left",
    },
    {
      title: "Get flexible leverage",
      description: "Trade larger positions and maximise your return potential with lower margin requirements.",
      icon: "📈",
      position: "top-right",
    },
    {
      title: "Round-the-clock support",
      description: "Our dedicated experts are available 24/5 to guide and assist you at every step.",
      icon: "🕐",
      position: "bottom-left",
    },
    {
      title: "Customisable price alerts",
      description: "Set real-time alerts to track asset movements and stay ahead with your strategy.",
      icon: "🔔",
      position: "bottom-right",
    },
  ];

  return (
    <Section className="bg-gradient-to-br from-gray-900 via-black to-red-950 text-white relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-radial from-red-900/20 via-transparent to-transparent opacity-50"></div>
      
      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6 mb-20">
          <h2 className="text-4xl lg:text-6xl font-bold">
            Empower Your Trading
          </h2>
          <p className="text-xl text-gray-300">
            Unlock advanced tools, insights, and support to maximise your trading potential.
          </p>
        </div>

        {/* Features Grid with Center Logo */}
        <div className="relative max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {features.map((feature, i) => (
              <div
                key={i}
                className={`space-y-4 ${
                  i % 2 === 0 ? 'md:text-right md:pr-20' : 'md:pl-20'
                } ${i < 2 ? 'md:pb-20' : 'md:pt-20'}`}
              >
                <div className={`flex items-center gap-4 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-3xl flex-shrink-0">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Center Logo */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:block">
            <div className="w-32 h-32 rounded-full bg-red-600 flex items-center justify-center shadow-2xl border-8 border-gray-900">
              <div className="flex gap-1">
                <div className="w-2 h-12 bg-white rounded-sm transform -skew-x-12"></div>
                <div className="w-2 h-12 bg-white rounded-sm transform -skew-x-12"></div>
                <div className="w-2 h-12 bg-white rounded-sm transform -skew-x-12"></div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

