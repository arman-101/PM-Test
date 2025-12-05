"use client";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { useState } from "react";

export function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    [
      {
        name: "Adam Keller",
        initials: "AK",
        content: "I'm new in trading and I really like that Premier let me start small. I can trade crypto and few other assets easy. Withdraws are quick too. Help Center is simple to use and I learned a lot from there.",
        verified: true,
      },
      {
        name: "Lucas Vermeer",
        initials: "LV",
        content: "Premier works well for me. KYC was fast and support people (so milos!) 😊 helped me right away when I had a question. I was able to deposit and start trading in same day. Withdrawal came to my bank after 2 days. All smooth.",
        verified: true,
      },
      {
        name: "David Lorens",
        initials: "DL",
        content: "Been using Premier for about 3 months now. Card deposit fast and they always show in balance within a minute. I withdraw my profit each month and it's always in my bank by end of day. Very happy.",
        verified: false,
      },
    ],
    [
      {
        name: "Marco Lazzari",
        initials: "ML",
        content: "My experience with PM is perfect so far. Payouts come same day few hours max. Works good with both crypto and credit card. You can take out many times per day and no hidden fees. Spreads are ok too 😊",
        verified: false,
      },
      {
        name: "Petar Ilic",
        initials: "PI",
        content: "I think Premier's trading cost are low compare to others. Spreads are good on most pairs, deposit is free, for withdraw they have a small fee but it's fine. Thanks guys",
        verified: false,
      },
      {
        name: "Mark \"Clips\" Renard",
        initials: "MR",
        content: "Premier is a serious broker. Web platform looks nice and runs good. Support reply quick and helpful. Sometimes small slippage in busy time but nothing crazy. Commisions are low so I stay here.",
        verified: false,
      },
    ],
    [
      {
        name: "TradeAce92",
        initials: "TA",
        content: "Good service 😊 Never had a single problem with withdraw. Usually takes under 24 hours. You get update when it's submitted and when it's done. Got many assets to trade and the spreads are not bad. And mT5 Thank you!",
        verified: true,
      },
      {
        name: "Shivani Kaur",
        initials: "SK",
        content: "Multiple withdraws made, all success. Used both bank and international transfer. Also few friends joined from my referral and no issue for them. Been here long time, still all fine.",
        verified: false,
      },
      {
        name: "Mateusz Durek",
        initials: "MD",
        content: "Deposit and withdraws are fast. One time my payout came before my bank even show the deduction lol. Trade speed is good and data feed fast too. Feels like top level broker.",
        verified: false,
      },
    ],
  ];

  return (
    <Section className="bg-gradient-to-br from-pink-50 via-red-50 to-orange-50">
      <Container>
        <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold">
            What <span className="text-red-600">Premier</span> Traders<br />
            are saying about us
          </h2>
          <p className="text-xl text-gray-600">
            Join a growing community of professionals who rely on our platform to trade smarter every day.
          </p>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setCurrentSlide(Math.min(testimonials.length - 1, currentSlide + 1))}
            disabled={currentSlide === testimonials.length - 1}
            className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 transition-all duration-500">
          {testimonials[currentSlide].map((testimonial, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <p className="text-gray-700 leading-relaxed mb-6">
                {testimonial.content}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold">
                    {testimonial.initials}
                  </div>
                  <div className="font-bold text-gray-900">
                    {testimonial.name}
                  </div>
                </div>
                {testimonial.verified ? (
                  <div className="text-red-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                    </svg>
                  </div>
                ) : (
                  <div className="text-gray-300">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

