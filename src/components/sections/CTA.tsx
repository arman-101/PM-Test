import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function CTA() {
  return (
    <Section className="bg-white">
      <Container>
        <div className="bg-gradient-to-br from-red-600 via-red-700 to-red-900 rounded-3xl overflow-hidden relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center p-12 lg:p-16 relative z-10">
            {/* Left Content */}
            <div className="text-white space-y-8">
              <div className="flex items-center gap-8">
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/30">
                    <span className="text-3xl font-bold">1</span>
                  </div>
                </div>
                <h3 className="text-4xl font-bold">Register</h3>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/30">
                    <span className="text-3xl font-bold">2</span>
                  </div>
                </div>
                <h3 className="text-4xl font-bold">Fund</h3>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/30">
                    <span className="text-3xl font-bold">3</span>
                  </div>
                </div>
                <h3 className="text-4xl font-bold">Start Trading</h3>
              </div>

              <div className="pt-4 space-y-4">
                <p className="text-xl text-white/90">
                  Ready to trade smarter? Get instant access to global markets with reliable tools and 24/5 support.
                </p>
                <Button size="lg" variant="outline" className="bg-white text-red-600 hover:bg-gray-50">
                  Get Started
                </Button>
              </div>
            </div>

            {/* Right Content - Decorative */}
            <div className="relative hidden lg:block">
              <div className="relative">
                {/* Hand with coins animation */}
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <span className="text-9xl">🤚</span>
                    {/* Floating coins */}
                    <div className="absolute top-0 right-0 space-y-2">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/40 animate-bounce"
                          style={{
                            animationDelay: `${i * 0.1}s`,
                            animationDuration: "2s",
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

