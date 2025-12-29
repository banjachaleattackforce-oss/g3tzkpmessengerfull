import React, { useState } from 'react';
import { Check, X } from 'lucide-react';

const PricingDetailed: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<'app' | 'business' | 'bundle'>('bundle');

  const tiers = [
    {
      id: 'app',
      name: 'App License',
      price: '£30',
      period: 'Lifetime',
      description: 'Full messaging and navigation experience',
      cta: 'Buy Now',
      highlighted: false,
      features: {
        messaging: [
          { name: 'P2P Direct Messaging', included: true },
          { name: 'Group Messaging', included: true },
          { name: 'Voice Messages', included: true },
          { name: 'Location Sharing', included: true },
          { name: 'Emergency Messaging', included: true }
        ],
        calling: [
          { name: 'Voice Calls', included: true },
          { name: 'Video Calls', included: true },
          { name: 'Screen Sharing', included: true },
          { name: 'Call Recording', included: true }
        ],
        navigation: [
          { name: 'Geodesic Navigation', included: true },
          { name: 'Transit Planning', included: true },
          { name: 'Real-time Navigation', included: true },
          { name: 'Voice Navigation', included: true },
          { name: 'Offline Maps', included: true }
        ],
        security: [
          { name: 'End-to-End Encryption', included: true },
          { name: 'X3DH + Double Ratchet', included: true },
          { name: 'Anti-Spoofing Keys', included: true },
          { name: '90-day Key Rotation', included: true }
        ],
        updates: [
          { name: 'Automatic Updates', included: true },
          { name: 'Delta Updates via IPFS', included: true },
          { name: 'Version History', included: true }
        ],
        business: [
          { name: 'Business Marketplace Access', included: false },
          { name: 'Business Profile Creation', included: false },
          { name: 'Product Listing', included: false },
          { name: 'Business Verification', included: false }
        ]
      }
    },
    {
      id: 'business',
      name: 'Business Key',
      price: '£10',
      period: 'Per Business',
      description: 'List and manage one business profile',
      cta: 'Verify Business',
      highlighted: false,
      features: {
        marketplace: [
          { name: 'Business Profile Creation', included: true },
          { name: 'Product Catalog (Unlimited)', included: true },
          { name: 'Photo Gallery (9 Max)', included: true },
          { name: 'Business Location Mapping', included: true },
          { name: 'Business Hours Management', included: true }
        ],
        verification: [
          { name: 'Companies House Verification', included: true },
          { name: 'CRN Validation', included: true },
          { name: '7-Layer Fraud Detection', included: true },
          { name: 'Trust Score Computation', included: true }
        ],
        sync: [
          { name: 'P2P Business Sync', included: true },
          { name: 'Profile Auto-Update', included: true },
          { name: 'Decentralized Data', included: true }
        ],
        messaging: [
          { name: 'Direct Customer Messages', included: true },
          { name: 'Message Search', included: true },
          { name: 'Emergency Support', included: true }
        ],
        appFeatures: [
          { name: 'Full App Access', included: false },
          { name: 'P2P Messaging', included: false },
          { name: 'Voice/Video Calls', included: false },
          { name: 'Navigation Features', included: false }
        ]
      }
    },
    {
      id: 'bundle',
      name: 'Complete Bundle',
      price: '£39',
      period: 'Lifetime',
      description: 'App license + 5 business profiles. Best value.',
      cta: 'Get Bundle',
      highlighted: true,
      features: {
        included: [
          { name: 'App License (Full)', included: true },
          { name: 'Business Profiles (5)', included: true },
          { name: 'Unlimited Products Per Business', included: true },
          { name: 'P2P Messaging & Calls', included: true },
          { name: 'Marketplace Access', included: true },
          { name: 'Navigation (All Features)', included: true },
          { name: 'Business Verification (5x)', included: true },
          { name: 'Automatic Updates', included: true },
          { name: 'Lifetime Access', included: true }
        ]
      }
    }
  ];

  const comparison = [
    { category: 'Messaging & Calls', feature: 'P2P Messaging', app: true, business: false, bundle: true },
    { category: 'Messaging & Calls', feature: 'Voice/Video Calls', app: true, business: false, bundle: true },
    { category: 'Messaging & Calls', feature: 'Emergency Messaging', app: true, business: false, bundle: true },
    { category: 'Business', feature: 'Business Profile', app: false, business: true, bundle: true },
    { category: 'Business', feature: 'Product Catalog', app: false, business: true, bundle: true },
    { category: 'Business', feature: 'Photo Gallery', app: false, business: true, bundle: true },
    { category: 'Verification', feature: 'Business Verification', app: false, business: true, bundle: true },
    { category: 'Verification', feature: 'Fraud Detection (7-Layer)', app: false, business: true, bundle: true },
    { category: 'Navigation', feature: 'Geodesic Navigation', app: true, business: false, bundle: true },
    { category: 'Navigation', feature: 'Transit Planning', app: true, business: false, bundle: true },
    { category: 'Security', feature: 'End-to-End Encryption', app: true, business: false, bundle: true },
    { category: 'Updates', feature: 'Automatic Updates', app: true, business: false, bundle: true }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 lg:py-24">
      {/* Hero */}
      <section className="text-center mb-24">
        <h1 className="text-5xl lg:text-6xl font-display font-black mb-6 tracking-tighter glow-cyan text-white">
          TRANSPARENT PRICING
        </h1>
        <p className="text-sm font-mono text-white/60 mb-12 tracking-[0.4em] uppercase max-w-3xl mx-auto">
          Lifetime access. One-time payment. No subscriptions. No recurring fees. No surprise charges.
        </p>
      </section>

      {/* Tier Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            onClick={() => setSelectedTier(tier.id as any)}
            className={`spatial-glass border-2 transition-all cursor-pointer overflow-hidden ${
              tier.highlighted
                ? 'border-secondary ring-2 ring-secondary/30 md:scale-105'
                : 'border-primary/20 hover:border-primary/60'
            }`}
          >
            {tier.highlighted && (
              <div className="bg-secondary/10 px-4 py-2 text-center border-b border-secondary/20">
                <span className="font-mono text-[9px] font-bold text-secondary uppercase tracking-widest">BEST VALUE</span>
              </div>
            )}

            <div className="p-8">
              <h3 className={`text-2xl font-display font-black uppercase tracking-[0.2em] mb-2 ${
                tier.highlighted ? 'text-secondary glow-green' : 'text-primary glow-cyan'
              }`}>
                {tier.name}
              </h3>
              <div className="mb-4">
                <div className="text-4xl font-black text-white">{tier.price}</div>
                <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest">{tier.period}</div>
              </div>
              <p className="text-white/60 font-mono text-[10px] mb-8 leading-relaxed">{tier.description}</p>

              <button
                className={`w-full px-6 py-4 font-black text-xs tracking-[0.3em] uppercase transition-all mb-8 ${
                  tier.highlighted
                    ? 'bg-secondary text-dark hover:brightness-125'
                    : 'bg-primary text-dark hover:brightness-125'
                }`}
              >
                {tier.cta}
              </button>

              {/* Features */}
              <div className="space-y-4">
                {tier.id === 'bundle' ? (
                  <div className="space-y-2">
                    {(tier.features.included || []).map((feat, i) => (
                      <div key={i} className="flex items-center gap-3 text-[10px] font-mono">
                        <Check className="w-4 h-4 text-secondary flex-shrink-0" />
                        <span className="text-white/70">{feat.name}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  Object.entries(tier.features).map(([category, items]: any) => (
                    <div key={category}>
                      <div className="text-[9px] font-mono font-bold text-primary/60 uppercase tracking-widest mb-2 capitalize">
                        {category.replace(/([A-Z])/g, ' $1')}
                      </div>
                      <div className="space-y-1">
                        {items.map((feat: any, i: number) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 text-[9px] font-mono"
                          >
                            {feat.included ? (
                              <Check className="w-3 h-3 text-secondary flex-shrink-0" />
                            ) : (
                              <X className="w-3 h-3 text-white/20 flex-shrink-0" />
                            )}
                            <span className={feat.included ? 'text-white/70' : 'text-white/30'}>
                              {feat.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Detailed Comparison Table */}
      <section className="mb-24 border-t border-primary/10 pt-20">
        <h2 className="text-2xl font-display font-black mb-12 text-primary glow-cyan uppercase">Feature Comparison</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-left p-4 font-mono font-bold text-primary uppercase tracking-wider text-[10px]">Feature</th>
                <th className="text-center p-4 font-mono font-bold text-primary uppercase tracking-wider text-[10px]">App (£30)</th>
                <th className="text-center p-4 font-mono font-bold text-primary uppercase tracking-wider text-[10px]">Business (£10)</th>
                <th className="text-center p-4 font-mono font-bold text-secondary uppercase tracking-wider text-[10px]">Bundle (£39)</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-primary/10 ${
                    i % 2 === 0 ? 'bg-dark/20' : 'bg-dark/40'
                  }`}
                >
                  <td className="p-4">
                    <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest mb-1">{row.category}</div>
                    <div className="text-[10px] font-mono font-bold text-white">{row.feature}</div>
                  </td>
                  <td className="text-center p-4">
                    {row.app ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <X className="w-5 h-5 text-white/20 mx-auto" />}
                  </td>
                  <td className="text-center p-4">
                    {row.business ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <X className="w-5 h-5 text-white/20 mx-auto" />}
                  </td>
                  <td className="text-center p-4">
                    {row.bundle ? <Check className="w-5 h-5 text-secondary mx-auto" /> : <X className="w-5 h-5 text-white/20 mx-auto" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-primary/10 pt-20">
        <h2 className="text-2xl font-display font-black mb-12 text-primary glow-cyan uppercase">Pricing FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Is there a free trial?',
              a: 'Yes! 7-day free trial with full features. No credit card required. Cancel anytime.'
            },
            {
              q: 'Are there subscription fees?',
              a: 'No. One-time payment. Lifetime access. Never pay again. No recurring charges.'
            },
            {
              q: 'Can I buy multiple business keys?',
              a: 'Yes. Each business profile needs its own £10 key. Manage unlimited businesses from one account.'
            },
            {
              q: 'What if I want to buy the bundle but already have the app?',
              a: 'Contact support. We\'ll prorate your purchase to £9 (£39 bundle - £30 app already paid).'
            },
            {
              q: 'Is the pricing in other currencies?',
              a: 'We accept Bitcoin, Ethereum, Solana, and GBP. Crypto prices updated in real-time.'
            },
            {
              q: 'What if I don\'t like it?',
              a: '30-day money-back guarantee. No questions asked. Full refund if unsatisfied.'
            }
          ].map((item, i) => (
            <div key={i} className="spatial-glass p-6 border border-primary/20">
              <h4 className="font-mono font-bold text-white uppercase tracking-wider mb-3">{item.q}</h4>
              <p className="text-white/60 font-mono text-[11px] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center mt-24 border-t border-primary/10 pt-20">
        <h2 className="text-3xl font-display font-black mb-8 text-primary glow-cyan uppercase">Ready To Get Started?</h2>
        <p className="text-white/60 font-mono text-sm mb-12">Choose your tier. Activate immediately. Lifetime access.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-12 py-4 bg-secondary text-dark font-black text-xs tracking-[0.3em] hover:brightness-125">
            GET_COMPLETE_BUNDLE
          </button>
          <button className="px-12 py-4 border-2 border-primary/40 text-primary font-black text-xs tracking-[0.3em] hover:bg-primary/10">
            FREE_TRIAL_7_DAYS
          </button>
        </div>
      </section>
    </div>
  );
};

export default PricingDetailed;
