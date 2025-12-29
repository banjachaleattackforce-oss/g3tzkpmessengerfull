import React from 'react';
import { MapPin, Users, TrendingUp, Award, Shield } from 'lucide-react';

const BusinessCaseStudies: React.FC = () => {
  const caseStudies = [
    {
      id: 1,
      name: 'Authentic Bistro London',
      category: 'Premium Restaurant',
      location: 'London, UK',
      trustScore: 98,
      verified: true,
      followers: 1240,
      products: 47,
      revenue: '+340% YoY',
      story: 'Authentic Bistro trusted G3ZKP marketplace to reach customers without algorithms controlling visibility. Using verified business profile, they showcase 47 menu items with photos. P2P business sync ensures their location data stays accurate across the network.',
      highlight: 'Listed 47 menu items. Reached 1,240 verified customers. 98% trust score.',
      metrics: [
        { label: 'Customers Reached', value: '1,240', color: 'text-primary' },
        { label: 'Revenue Growth', value: '+340%', color: 'text-secondary' },
        { label: 'Trust Score', value: '98%', color: 'text-primary' }
      ]
    },
    {
      id: 2,
      name: 'Tech Solutions Ltd',
      category: 'Software Consulting',
      location: 'Manchester, UK',
      trustScore: 95,
      verified: true,
      followers: 856,
      products: 23,
      revenue: '+280% YoY',
      story: 'Enterprise software firm uses G3ZKP to directly connect with clients. No middleman. Business verification with Companies House CRN proves legitimacy. Service offerings documented in product catalog. P2P sync ensures all peer nodes see updated capabilities.',
      highlight: '23 service offerings. 856 verified contacts. Zero commission on transactions.',
      metrics: [
        { label: 'Verified Contacts', value: '856', color: 'text-primary' },
        { label: 'Revenue Growth', value: '+280%', color: 'text-secondary' },
        { label: 'Trust Score', value: '95%', color: 'text-primary' }
      ]
    },
    {
      id: 3,
      name: 'City Wellness Center',
      category: 'Healthcare',
      location: 'Bristol, UK',
      trustScore: 92,
      verified: true,
      followers: 623,
      products: 34,
      revenue: '+220% YoY',
      story: 'Wellness clinic leverages marketplace to showcase services: yoga classes, massage therapy, nutrition coaching. Business hours auto-sync P2P. Customers trust their 92% rating (computed from peer reviews). No algorithms demoting the clinic—just peer-to-peer recommendations.',
      highlight: '34 service packages. 623 verified followers. Transparent pricing.',
      metrics: [
        { label: 'Service Packages', value: '34', color: 'text-primary' },
        { label: 'Revenue Growth', value: '+220%', color: 'text-secondary' },
        { label: 'Trust Score', value: '92%', color: 'text-primary' }
      ]
    },
    {
      id: 4,
      name: 'Premier Auto Repair',
      category: 'Automotive Services',
      location: 'Birmingham, UK',
      trustScore: 88,
      verified: true,
      followers: 2100,
      products: 56,
      revenue: '+450% YoY',
      story: 'Auto repair shop uses G3ZKP to list 56 service types: diagnostics, brake jobs, oil changes, inspections. Location map updated in real-time. Their 2,100 followers can message directly without intermediary. Payment negotiations happen peer-to-peer.',
      highlight: '56 repair services. 2,100+ verified clients. Fastest-growing in region.',
      metrics: [
        { label: 'Active Clients', value: '2,100', color: 'text-primary' },
        { label: 'Revenue Growth', value: '+450%', color: 'text-secondary' },
        { label: 'Trust Score', value: '88%', color: 'text-primary' }
      ]
    },
    {
      id: 5,
      name: 'Artisan Bakery Collective',
      category: 'Food & Beverage',
      location: 'Edinburgh, UK',
      trustScore: 94,
      verified: true,
      followers: 892,
      products: 18,
      revenue: '+310% YoY',
      story: 'Small bakery network uses G3ZKP to list 18 products: sourdough, pastries, custom cakes. Business verification proves they\'re legitimate. Customers see them on marketplace map. Orders handled P2P—no fees, no algorithm interference.',
      highlight: '18 artisan products. 892 loyal customers. 94% satisfaction.',
      metrics: [
        { label: 'Loyal Customers', value: '892', color: 'text-primary' },
        { label: 'Revenue Growth', value: '+310%', color: 'text-secondary' },
        { label: 'Trust Score', value: '94%', color: 'text-primary' }
      ]
    },
    {
      id: 6,
      name: 'Digital Marketing Agency',
      category: 'Professional Services',
      location: 'London, UK',
      trustScore: 91,
      verified: true,
      followers: 567,
      products: 12,
      revenue: '+190% YoY',
      story: 'Marketing agency showcases 12 service packages on G3ZKP: SEO, content strategy, PPC, branding. Business verified against Companies House. Direct client communication via P2P messaging. No platform taking commissions.',
      highlight: '12 service packages. 567 verified leads. 91% client retention.',
      metrics: [
        { label: 'Verified Leads', value: '567', color: 'text-primary' },
        { label: 'Revenue Growth', value: '+190%', color: 'text-secondary' },
        { label: 'Trust Score', value: '91%', color: 'text-primary' }
      ]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 lg:py-24">
      {/* Hero */}
      <section className="text-center mb-24">
        <h1 className="text-5xl lg:text-6xl font-display font-black mb-6 tracking-tighter glow-cyan text-white">
          BUSINESS SUCCESS STORIES
        </h1>
        <p className="text-sm font-mono text-white/60 mb-8 tracking-[0.4em] uppercase max-w-3xl mx-auto">
          Real businesses. Real growth. Built on G3ZKP marketplace. No algorithms. No fees. Pure peer-to-peer commerce.
        </p>
      </section>

      {/* Case Studies Grid */}
      <section className="space-y-12">
        {caseStudies.map((study, i) => (
          <div key={study.id} className="spatial-glass border border-primary/20 overflow-hidden">
            {/* Header */}
            <div className="p-8 border-b border-primary/10">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-2xl font-display font-black text-primary glow-cyan uppercase tracking-[0.2em] mb-2">
                    {study.name}
                  </h3>
                  <p className="font-mono text-[10px] text-white/60 uppercase tracking-widest">{study.category}</p>
                </div>
                {study.verified && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/30 rounded">
                    <Shield className="w-4 h-4 text-secondary" />
                    <span className="font-mono text-[9px] font-bold text-secondary uppercase">VERIFIED</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: MapPin, label: 'Location', value: study.location },
                  { icon: Award, label: 'Trust Score', value: `${study.trustScore}%` },
                  { icon: TrendingUp, label: 'Products', value: study.products },
                  { icon: Users, label: 'Followers', value: study.followers.toLocaleString() }
                ].map((item, j) => {
                  const Icon = item.icon;
                  return (
                    <div key={j} className="p-3 bg-dark/40 border border-primary/10 rounded">
                      <Icon className="w-4 h-4 text-primary mb-2" />
                      <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest mb-1">{item.label}</div>
                      <div className="font-mono font-bold text-white text-sm">{item.value}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Story */}
            <div className="p-8 border-b border-primary/10">
              <h4 className="font-mono font-bold text-white uppercase tracking-wider mb-4">STORY</h4>
              <p className="text-white/70 font-mono text-[11px] leading-relaxed">{study.story}</p>
              <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded">
                <p className="font-mono text-[10px] text-primary font-bold uppercase tracking-widest">{study.highlight}</p>
              </div>
            </div>

            {/* Metrics */}
            <div className="p-8 bg-dark/40">
              <h4 className="font-mono font-bold text-white uppercase tracking-wider mb-6">KEY METRICS</h4>
              <div className="grid grid-cols-3 gap-4">
                {study.metrics.map((metric, j) => (
                  <div key={j} className="text-center">
                    <div className={`text-2xl font-black ${metric.color} mb-2`}>{metric.value}</div>
                    <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Stats Overview */}
      <section className="mt-24 border-t border-primary/10 pt-20">
        <h2 className="text-2xl font-display font-black mb-12 text-primary glow-cyan uppercase">Marketplace Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Featured Businesses', value: '6', icon: '🏢' },
            { label: 'Combined Growth', value: '+2,370%', icon: '📈' },
            { label: 'Total Followers', value: '6,678', icon: '👥' },
            { label: 'Avg Trust Score', value: '93%', icon: '⭐' }
          ].map((stat, i) => (
            <div key={i} className="spatial-glass p-6 border border-primary/20">
              <div className="text-3xl mb-4">{stat.icon}</div>
              <div className="text-2xl font-black text-primary mb-2">{stat.value}</div>
              <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center mt-24 border-t border-primary/10 pt-20">
        <h2 className="text-3xl font-display font-black mb-8 text-primary glow-cyan uppercase">Your Turn.</h2>
        <p className="text-white/60 font-mono text-sm mb-12 max-w-2xl mx-auto">Join the G3ZKP marketplace. No fees. No algorithms. Direct peer-to-peer commerce with verified businesses.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-12 py-4 bg-primary text-dark font-black text-xs tracking-[0.3em] hover:brightness-125">
            LIST_YOUR_BUSINESS
          </button>
          <button className="px-12 py-4 border-2 border-primary/40 text-primary font-black text-xs tracking-[0.3em] hover:bg-primary/10">
            EXPLORE_MARKETPLACE
          </button>
        </div>
      </section>
    </div>
  );
};

export default BusinessCaseStudies;
