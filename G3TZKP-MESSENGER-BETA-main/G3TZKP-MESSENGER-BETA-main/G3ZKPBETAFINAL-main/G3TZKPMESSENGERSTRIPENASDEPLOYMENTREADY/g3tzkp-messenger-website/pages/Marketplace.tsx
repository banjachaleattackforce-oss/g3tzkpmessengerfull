import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Shield, TrendingUp, Users, Award, Store, ChevronRight } from 'lucide-react';

const Marketplace: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'restaurant', label: 'Restaurants' },
    { value: 'retail', label: 'Retail' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'professional', label: 'Professional Services' },
    { value: 'automotive', label: 'Automotive' },
    { value: 'beauty', label: 'Beauty & Salon' },
    { value: 'accommodation', label: 'Accommodation' }
  ];

  const featuredBusinesses = [
    {
      id: 1,
      name: 'Authentic Bistro London',
      category: 'restaurant',
      location: 'London, UK',
      verified: true,
      trustScore: 98,
      products: 47,
      followers: 1240,
      description: 'Premium French cuisine with local ingredients'
    },
    {
      id: 2,
      name: 'Tech Solutions Ltd',
      category: 'professional',
      location: 'Manchester, UK',
      verified: true,
      trustScore: 95,
      products: 23,
      followers: 856,
      description: 'Enterprise software consulting and development'
    },
    {
      id: 3,
      name: 'City Wellness Center',
      category: 'healthcare',
      location: 'Bristol, UK',
      verified: true,
      trustScore: 92,
      products: 34,
      followers: 623,
      description: 'Holistic health and wellness services'
    },
    {
      id: 4,
      name: 'Premier Auto Repair',
      category: 'automotive',
      location: 'Birmingham, UK',
      verified: true,
      trustScore: 88,
      products: 56,
      followers: 2100,
      description: 'Expert vehicle maintenance and repairs'
    }
  ];

  const stats = [
    { label: 'Verified Businesses', value: '2,847', icon: Shield },
    { label: 'Active Users', value: '45,392', icon: Users },
    { label: 'Trust Score Avg', value: '91%', icon: Award },
    { label: 'Products Listed', value: '156,423', icon: TrendingUp }
  ];

  const features = [
    { title: 'Verified Profiles', icon: '✓', desc: 'All businesses verified against Companies House. Trust scores computed from peer ratings.' },
    { title: 'Product Catalogs', icon: '📦', desc: 'Unlimited products per business. Photos, descriptions, pricing. Feature up to 3 items.' },
    { title: 'Location Mapping', icon: '🗺', desc: 'Interactive business maps. Search by radius. Real-time location data synced P2P.' },
    { title: 'Fraud Detection', icon: '🛡', desc: '7-layer ZKP detection system. Identifies trafficking patterns without reading content.' },
    { title: 'Business Hours', icon: '🕐', desc: 'Set opening hours per day. Customers see when you\'re available. Update in real-time.' },
    { title: 'P2P Synchronization', icon: '🔄', desc: 'Profile updates sync across the peer network. Decentralized, no central database.' }
  ];

  const filteredBusinesses = useMemo(() => {
    return featuredBusinesses.filter(b => {
      const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || b.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24">
      {/* Hero Section */}
      <section className="text-center mb-24">
        <h1 className="text-5xl lg:text-7xl font-display font-black mb-6 tracking-tighter glow-cyan text-white">
          DISCOVER. VERIFY. TRANSACT.
        </h1>
        <p className="text-sm font-mono text-white/60 mb-12 tracking-[0.4em] uppercase max-w-3xl mx-auto">
          A decentralized business marketplace powered by zero-knowledge proofs. Find verified businesses. Protect your privacy. Support your community.
        </p>

        {/* Search Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="spatial-glass p-8 border border-primary/30">
            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary/40 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search business name or product..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-dark/40 border border-primary/20 text-white placeholder-white/30 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <button className="px-8 py-3 bg-primary text-dark font-mono font-bold text-xs tracking-widest hover:brightness-125 transition-all">
                SEARCH
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-4 py-2 text-[10px] font-mono font-bold tracking-widest transition-all ${
                    selectedCategory === cat.value
                      ? 'bg-primary text-dark'
                      : 'bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="spatial-glass p-6 border border-primary/20">
                <Icon className="w-8 h-8 text-primary mb-4 mx-auto" />
                <div className="text-2xl lg:text-3xl font-black text-primary mb-2">{stat.value}</div>
                <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="mb-24">
        <h2 className="text-3xl font-display font-black mb-12 text-primary glow-cyan uppercase tracking-[0.2em]">Featured Businesses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBusinesses.map((business) => (
            <div
              key={business.id}
              className="spatial-glass p-6 border border-primary/20 hover:border-primary/60 transition-all group cursor-pointer"
            >
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-mono font-bold text-sm text-white group-hover:text-primary transition-colors">
                      {business.name}
                    </h3>
                    <p className="text-[9px] font-mono text-white/40 uppercase tracking-wider">{business.category}</p>
                  </div>
                  {business.verified && (
                    <Shield className="w-5 h-5 text-secondary" />
                  )}
                </div>
              </div>

              <div className="mb-4 space-y-2 text-[9px] font-mono text-white/50">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary/60" />
                  {business.location}
                </div>
                <div className="text-white/60">{business.description}</div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-3 bg-dark/40 border border-primary/10 mb-4 text-center">
                <div>
                  <div className="text-sm font-bold text-primary">{business.trustScore}%</div>
                  <div className="text-[8px] font-mono text-white/40">TRUST</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-secondary">{business.products}</div>
                  <div className="text-[8px] font-mono text-white/40">PRODUCTS</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{business.followers}</div>
                  <div className="text-[8px] font-mono text-white/40">FOLLOWERS</div>
                </div>
              </div>

              <button className="w-full px-4 py-2 bg-primary/10 border border-primary/30 text-primary font-mono font-bold text-[9px] tracking-widest hover:bg-primary hover:text-dark transition-all">
                VIEW_PROFILE
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-24 border-t border-primary/10 pt-20">
        <h2 className="text-3xl font-display font-black mb-12 text-primary glow-cyan uppercase tracking-[0.2em]">How The Marketplace Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Search & Discover',
              desc: 'Browse verified businesses in your area. Filter by category, location, or trust score. Find exactly what you need.'
            },
            {
              title: 'Verify Identity',
              desc: 'Every seller verifies their identity with Companies House CRN. Our 7-layer fraud detection protects buyers from bad actors.'
            },
            {
              title: 'Transact Safely',
              desc: 'Connect directly with sellers. Conduct business peer-to-peer. Your data syncs across the P2P network, never centralized.'
            }
          ].map((step, i) => (
            <div key={i} className="spatial-glass p-8 border border-primary/20">
              <div className="text-3xl font-bold text-primary mb-4 font-mono">{String(i + 1).padStart(2, '0')}.</div>
              <h3 className="font-mono font-bold text-sm mb-4 text-white uppercase tracking-wider">{step.title}</h3>
              <p className="text-white/60 text-[11px] font-mono leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Marketplace Features */}
      <section className="mb-24 border-t border-primary/10 pt-20">
        <h2 className="text-3xl font-display font-black mb-12 text-primary glow-cyan uppercase tracking-[0.2em]">Marketplace Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="spatial-glass p-6 border border-primary/20 flex gap-6">
              <div className="text-3xl min-w-[50px]">{feature.icon}</div>
              <div>
                <h4 className="font-mono font-bold text-sm text-white mb-2 uppercase tracking-wider">{feature.title}</h4>
                <p className="text-white/60 text-[11px] font-mono leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center border-t border-primary/10 pt-20">
        <h2 className="text-3xl font-display font-black mb-8 text-primary glow-cyan uppercase tracking-[0.2em]">Ready To List Your Business?</h2>
        <p className="text-white/60 font-mono text-sm mb-12 max-w-2xl mx-auto">
          Purchase a £10 business key to unlock your profile. Verify your CRN, upload photos and products, and start reaching customers today.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            to="/business-verification"
            className="px-12 py-4 bg-primary text-dark font-black text-xs tracking-[0.3em] hover:brightness-125 transition-all"
          >
            START_VERIFICATION
          </Link>
          <Link
            to="/pricing-detailed"
            className="px-12 py-4 border-2 border-primary/40 text-primary font-black text-xs tracking-[0.3em] hover:bg-primary/10 transition-all"
          >
            VIEW_PRICING
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Marketplace;
