import { Container } from "@/components/ui/Container";

export function Footer() {
  const paymentMethods = [
    { name: "PayPal", icon: "💳" },
    { name: "MasterCard", icon: "💳" },
    { name: "Skrill", icon: "💳" },
    { name: "Apple Pay", icon: "🍎" },
    { name: "Visa", icon: "💳" },
  ];

  const quickLinks = ["About Us", "Our Markets", "Platforms", "Pricing"];
  const supportLinks = ["Help Center", "FAQs", "Terms & Conditions", "Privacy Policy"];
  const companyLinks = ["Careers", "News & Updates", "Partnerships", "Legal Documents"];

  const socialLinks = [
    { name: "Facebook", icon: "f" },
    { name: "LinkedIn", icon: "in" },
    { name: "Instagram", icon: "📷" },
    { name: "YouTube", icon: "▶" },
    { name: "Twitter", icon: "🐦" },
  ];

  return (
    <footer className="bg-black text-white">
      {/* Top Red Bar */}
      <div className="bg-red-600 h-2"></div>

      {/* Payment Methods */}
      <div className="border-b border-gray-800">
        <Container>
          <div className="py-8 flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {paymentMethods.map((method, i) => (
              <div key={i} className="text-white/80 hover:text-white transition-colors">
                {method.name === "PayPal" && (
                  <span className="text-2xl font-bold">PayPal</span>
                )}
                {method.name === "MasterCard" && (
                  <div className="flex items-center gap-1">
                    <div className="w-8 h-8 rounded-full bg-red-600"></div>
                    <div className="w-8 h-8 rounded-full bg-yellow-500 -ml-4"></div>
                    <span className="ml-2 font-bold">MasterCard</span>
                  </div>
                )}
                {method.name === "Skrill" && (
                  <span className="text-2xl font-bold">Skrill</span>
                )}
                {method.name === "Apple Pay" && (
                  <span className="text-2xl font-bold">🍎 Pay</span>
                )}
                {method.name === "Visa" && (
                  <span className="text-2xl font-bold">VISA</span>
                )}
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Main Footer Content */}
      <Container>
        <div className="py-16 grid lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-2 h-8 bg-red-600 rounded-sm transform -skew-x-12"></div>
                <div className="w-2 h-8 bg-red-600 rounded-sm transform -skew-x-12"></div>
                <div className="w-2 h-8 bg-red-600 rounded-sm transform -skew-x-12"></div>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-bold">premier</span>
                <span className="text-xl font-bold">markets</span>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 21.38% of retail investor accounts generate profits when trading CFDs with this provider. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors"
                >
                  {i === 0 && <span className="text-red-600">f</span>}
                  {i === 1 && <span className="text-sm font-bold">in</span>}
                  {i === 2 && <span>📷</span>}
                  {i === 3 && <span>▶</span>}
                  {i === 4 && <span>🐦</span>}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-6">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-6">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      {/* Legal Disclaimer */}
      <div className="border-t border-gray-800">
        <Container>
          <div className="py-8 space-y-6 text-xs text-gray-500">
            <p>
              CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 21.38% of retail investor accounts generate profits when trading CFDs with this provider. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
            </p>
            <p>
              Premier Markets Ltd. trading as Premier Markets is a company incorporated under company number: A000003075 in Anguilla. Our registered office is located at Anguilla, The Valley, Kismet House, Sandy Hill, PO Box P.O.Box 174The information on this site is not directed at residents of Russia, Afghanistan, Belgium, Canada, India, United States or any country or jurisdiction where such distribution or use would be contrary to local law, sanctions or regulation.
            </p>
            <p className="text-center pt-4">
              Copyright © 2025 Premier Markets - All Rights Reserved.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}

