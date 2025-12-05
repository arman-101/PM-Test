"use client";

import { Button } from "@/components/ui/Button";
import { useState, useEffect } from "react";
import Image from "next/image";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show nav when scrolling up (even a tiny bit)
      if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      } 
      // Hide nav when scrolling down
      else if (currentScrollY > lastScrollY && currentScrollY > 10) {
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 bg-white border-b border-border transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Top Bar */}
      <div className="border-b border-border relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center gap-6">
              <button className="text-primary font-medium relative flex items-center h-full">
                Personal
                <span className="absolute left-0 right-0 h-[2px] bg-primary" style={{ bottom: '-3px' }}></span>
              </button>
              <div className="h-4 w-px bg-gray-300"></div>
              <button className="text-muted hover:text-text">
                Institutional
              </button>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-muted hover:text-text">WebTrader</a>
              <div className="h-4 w-px bg-gray-300"></div>
              <a href="#" className="text-muted hover:text-text">Support</a>
              <div className="h-4 w-px bg-gray-300"></div>
              <a href="#" className="text-muted hover:text-text">Open Demo</a>
              <div className="h-4 w-px bg-gray-300"></div>
              <button className="flex items-center gap-2 text-muted hover:text-text">
                <img 
                  src="/images/lanuguage-icon.png" 
                  alt="Language" 
                  className="w-6 h-6 object-contain"
                  onError={(e) => {
                    console.error('Language icon failed to load:', e);
                  }}
                />
                <span>EN</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center gap-2">
              <Image 
                src="/images/icon.jpg" 
                alt="Premier Markets" 
                width={40} 
                height={40}
                className="w-10 h-10"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-bold text-gray-900">premier</span>
                <span className="text-xl font-bold text-gray-900">markets</span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-1 text-gray-900 hover:text-primary cursor-pointer">
              <span>Trading</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex items-center gap-1 text-gray-900 hover:text-primary cursor-pointer">
              <span>Discover</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex items-center gap-1 text-gray-900 hover:text-primary cursor-pointer">
              <span>Promotions</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex items-center gap-1 text-gray-900 hover:text-primary cursor-pointer">
              <span>Company</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <a href="#" className="text-primary hover:text-primary-hover font-medium flex items-center gap-2">
              Partner with us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button size="md" className="hidden md:inline-flex rounded-full">
              Register
            </Button>
            <button className="w-10 h-10 rounded-full bg-white hover:bg-gray-50 flex items-center justify-center overflow-hidden">
              <img 
                src="/images/profile-icon.png" 
                alt="Profile" 
                className="w-6 h-6 object-cover"
              />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="px-6 py-4 space-y-4">
            <a href="#" className="block py-2 text-gray-900">Trading</a>
            <a href="#" className="block py-2 text-gray-900">Discover</a>
            <a href="#" className="block py-2 text-gray-900">Promotions</a>
            <a href="#" className="block py-2 text-gray-900">Company</a>
            <a href="#" className="block py-2 text-primary">Partner with us</a>
            <Button size="md" className="w-full rounded-full">
              Register
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

