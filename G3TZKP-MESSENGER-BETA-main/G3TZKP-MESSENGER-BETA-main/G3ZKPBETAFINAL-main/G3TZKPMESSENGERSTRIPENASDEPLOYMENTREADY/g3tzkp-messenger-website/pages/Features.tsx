import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Features: React.FC = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>('messaging');

  const featureCategories = [
    {
      id: 'messaging',
      title: 'P2P Messaging',
      icon: '💬',
      description: 'End-to-end encrypted messaging with X3DH and Double Ratchet protocols',
      features: [
        { name: 'Direct P2P Chat', tier: 'app', status: true },
        { name: 'Group Messaging', tier: 'app', status: true },
        { name: 'Emergency Messaging Service', tier: 'app', status: true },
        { name: 'Message Search', tier: 'app', status: true },
        { name: 'Voice Messages', tier: 'app', status: true },
        { name: 'Location Sharing', tier: 'app', status: true }
      ]
    },
    {
      id: 'calling',
      title: 'Voice & Video Calls',
      icon: '☎️',
      description: 'WebRTC-based encrypted calls with sub-100ms latency',
      features: [
        { name: 'Voice Calls', tier: 'app', status: true },
        { name: 'Video Calls', tier: 'app', status: true },
        { name: 'Call Recording', tier: 'app', status: true },
        { name: 'Group Video', tier: 'app', status: true },
        { name: 'Screen Sharing', tier: 'app', status: true },
        { name: 'Network Fallback', tier: 'app', status: true }
      ]
    },
    {
      id: 'business',
      title: 'Business Marketplace',
      icon: '🏪',
      description: 'Decentralized business directory with verification and mapping',
      features: [
        { name: 'Business Profile', tier: 'business', status: true },
        { name: 'Product Catalog', tier: 'business', status: true },
        { name: 'Business Maps', tier: 'business', status: true },
        { name: 'Photo Gallery (9 max)', tier: 'business', status: true },
        { name: 'Business Hours', tier: 'business', status: true },
        { name: 'Trust Score', tier: 'business', status: true },
        { name: 'P2P Business Sync', tier: 'business', status: true }
      ]
    },
    {
      id: 'fraud',
      title: 'Fraud Detection',
      icon: '🛡️',
      description: '7-layer ZKP-powered anti-trafficking system',
      features: [
        { name: 'Outlier Directorships Detection', tier: 'business', status: true },
        { name: 'Mass Registration Address Detection', tier: 'business', status: true },
        { name: 'Dormancy Pattern Detection', tier: 'business', status: true },
        { name: 'Financial Anomalies Detection', tier: 'business', status: true },
        { name: 'Circular Ownership Detection', tier: 'business', status: true },
        { name: 'Outlier Age Detection', tier: 'business', status: true },
        { name: 'Jurisdictional Risk Assessment', tier: 'business', status: true }
      ]
    },
    {
      id: 'navigation',
      title: 'Navigation & Maps',
      icon: '🗺️',
      description: 'Offline-capable navigation with geodesic routing',
      features: [
        { name: 'Geodesic Navigation', tier: 'app', status: true },
        { name: 'Transit Planning (European)', tier: 'app', status: true },
        { name: 'Real-time Navigation', tier: 'app', status: true },
        { name: 'Offline Maps', tier: 'app', status: true },
        { name: 'Route Planning', tier: 'app', status: true },
        { name: 'Voice Navigation', tier: 'app', status: true },
        { name: 'Traffic Updates', tier: 'app', status: true }
      ]
    },
    {
      id: 'updates',
      title: 'App Updates',
      icon: '🚀',
      description: 'Zero-downtime IPFS-based delta updates',
      features: [
        { name: 'Automatic Update Check', tier: 'app', status: true },
        { name: 'Delta Updates (IPFS)', tier: 'app', status: true },
        { name: 'Update Notifications', tier: 'app', status: true },
        { name: 'Version History', tier: 'app', status: true },
        { name: 'Rollback Capability', tier: 'app', status: true },
        { name: 'User Preference Control', tier: 'app', status: true }
      ]
    },
    {
      id: 'security',
      title: 'Security & Encryption',
      icon: '🔐',
      description: 'Military-grade cryptography with ZKP verification',
      features: [
        { name: 'End-to-End Encryption (All Messages)', tier: 'app', status: true },
        { name: 'X3DH Key Exchange', tier: 'app', status: true },
        { name: 'Double Ratchet Algorithm', tier: 'app', status: true },
        { name: 'Anti-Spoofing Keys', tier: 'app', status: true },
        { name: '90-day Key Rotation', tier: 'app', status: true },
        { name: 'Cryptographic License Validation', tier: 'app', status: true },
        { name: '12 ZKP Circuits Compiled', tier: 'app', status: true }
      ]
    },
    {
      id: 'pwa',
      title: 'PWA & Offline',
      icon: '📱',
      description: 'Service worker with offline-first architecture',
      features: [
        { name: 'Service Worker Installation', tier: 'app', status: true },
        { name: 'License Validation in SW', tier: 'app', status: true },
        { name: 'IndexedDB Encrypted Storage', tier: 'app', status: true },
        { name: 'Offline Message Queueing', tier: 'app', status: true },
        { name: 'Add to Home Screen', tier: 'app', status: true },
        { name: 'Automatic Sync', tier: 'app', status: true }
      ]
    },
    {
      id: 'media',
      title: 'Media & File Handling',
      icon: '🖼️',
      description: 'Advanced image processing and 3D rendering',
      features: [
        { name: 'File Upload/Download', tier: 'app', status: true },
        { name: 'Progress Tracking', tier: 'app', status: true },
        { name: '3D Tensor Processing', tier: 'app', status: true },
        { name: 'Background Removal Editor', tier: 'app', status: true },
        { name: 'Media 3D Rendering', tier: 'app', status: true },
        { name: 'Image Compression', tier: 'app', status: true }
      ]
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 lg:py-24">
      {/* Hero */}
      <section className="text-center mb-24">
        <h1 className="text-5xl lg:text-6xl font-display font-black mb-6 tracking-tighter glow-cyan text-white">
          COMPLETE FEATURE SET
        </h1>
        <p className="text-sm font-mono text-white/60 mb-8 tracking-[0.4em] uppercase max-w-3xl mx-auto">
          Everything you need for secure P2P communication, business management, and privacy-first navigation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'App License', price: '£30', features: 'Messaging, Calls, Navigation, Updates' },
            { title: 'Business Key', price: '£10', features: 'Business Profile, Marketplace, Verification' },
            { title: 'Bundle', price: '£39', features: 'Everything above (5 business profiles)' }
          ].map((tier, i) => (
            <div key={i} className="spatial-glass p-6 border border-primary/20">
              <h3 className="font-mono font-bold text-primary uppercase tracking-widest mb-2">{tier.title}</h3>
              <div className="text-2xl font-black text-white mb-2">{tier.price}</div>
              <p className="text-[9px] font-mono text-white/60">{tier.features}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Categories */}
      <section>
        <div className="space-y-4">
          {featureCategories.map((category) => (
            <div key={category.id} className="spatial-glass border border-primary/20 overflow-hidden">
              <button
                onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                className="w-full px-8 py-6 flex items-center justify-between hover:bg-dark/40 transition-colors"
              >
                <div className="flex items-center gap-4 text-left flex-1">
                  <div className="text-3xl">{category.icon}</div>
                  <div>
                    <h3 className="font-mono font-bold text-white uppercase tracking-wider">{category.title}</h3>
                    <p className="text-[9px] font-mono text-white/40 mt-1">{category.description}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-primary transition-transform ${
                    expandedCategory === category.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {expandedCategory === category.id && (
                <div className="border-t border-primary/10 px-8 py-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {category.features.map((feature, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 bg-dark/40 border border-primary/10 rounded"
                      >
                        <div className="text-primary font-bold text-lg">✓</div>
                        <div className="flex-1">
                          <div className="text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                            {feature.name}
                          </div>
                          <div className="text-[8px] font-mono text-white/40 uppercase tracking-widest mt-1">
                            {feature.tier === 'app' ? '📦 App License' : '🏪 Business Key'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center mt-24 border-t border-primary/10 pt-20">
        <h2 className="text-3xl font-display font-black mb-8 text-primary glow-cyan uppercase">Ready To Get Started?</h2>
        <p className="text-white/60 font-mono text-sm mb-12">Start your 7-day free trial. No credit card required.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-12 py-4 bg-primary text-dark font-black text-xs tracking-[0.3em] hover:brightness-125">
            ACTIVATE_TRIAL
          </button>
          <button className="px-12 py-4 border-2 border-primary/40 text-primary font-black text-xs tracking-[0.3em] hover:bg-primary/10">
            BUY_LICENSE
          </button>
        </div>
      </section>
    </div>
  );
};

export default Features;
