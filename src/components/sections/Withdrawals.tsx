import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function Withdrawals() {
  const features = [
    {
      title: "Ultra-Fast Processing",
      description: "Over 99% of withdrawals processed within 24 hours, based on verified 2025 internal performance data.",
      icon: "⚡",
      bgColor: "bg-red-100",
    },
    {
      title: "Secure & Transparent",
      description: "Tier 1 banking and custody partners keep your funds protected at every stage.",
      icon: "🛡️",
      bgColor: "bg-red-100",
    },
    {
      title: "Effortless Access",
      description: "Enjoy quick withdrawals with no hidden fees and a smooth, seamless process.",
      icon: "⭐",
      bgColor: "bg-red-100",
    },
  ];

  return (
    <Section className="bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
          <p className="text-red-600 font-medium text-lg">
            Access your funds anytime, anywhere.
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold">
            Seamless Withdrawals
          </h2>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-3xl p-8 lg:p-16 relative overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left - Features */}
            <div className="space-y-8">
              {features.map((feature, i) => (
                <div key={i} className="flex gap-6">
                  <div className={`w-16 h-16 rounded-2xl ${feature.bgColor} flex items-center justify-center text-3xl flex-shrink-0`}>
                    {feature.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right - Phone Mockup */}
            <div className="relative">
              <div className="relative z-10 max-w-md mx-auto">
                {/* Phone with notification */}
                <div className="relative">
                  {/* Main phone */}
                  <div className="aspect-[9/19] bg-gradient-to-br from-gray-900 to-black rounded-[3rem] p-3 shadow-2xl">
                    <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                      <div className="p-6 space-y-4">
                        <div className="flex justify-between items-center text-xs text-gray-400">
                          <span>9:41</span>
                          <div className="flex gap-1">
                            <div className="w-4 h-4 bg-gray-200 rounded"></div>
                          </div>
                        </div>
                        <div className="space-y-4 pt-8">
                          <h3 className="text-2xl font-bold">My Balance</h3>
                          <div className="text-5xl font-bold text-gray-900">
                            $20,123.75
                          </div>
                          <div className="text-green-600 flex items-center gap-2">
                            <span>↗</span>
                            <span>+$1,234.56 today</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Notification Card */}
                  <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-2xl p-4 border-2 border-blue-500 max-w-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                        <span className="text-2xl">👤</span>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Premier Markets</div>
                        <div className="font-bold">John Smith</div>
                        <div className="text-sm text-green-600 font-medium">
                          100% withdrawal completed
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mastercard Logo */}
                  <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4">
                    <div className="flex items-center gap-1">
                      <div className="w-8 h-8 rounded-full bg-red-600 opacity-80"></div>
                      <div className="w-8 h-8 rounded-full bg-yellow-500 opacity-80 -ml-4"></div>
                      <span className="ml-2 font-bold text-sm">mastercard</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-400 to-red-500 rounded-full blur-3xl opacity-20 -z-10"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-pink-400 to-red-500 rounded-full blur-3xl opacity-20 -z-10"></div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

