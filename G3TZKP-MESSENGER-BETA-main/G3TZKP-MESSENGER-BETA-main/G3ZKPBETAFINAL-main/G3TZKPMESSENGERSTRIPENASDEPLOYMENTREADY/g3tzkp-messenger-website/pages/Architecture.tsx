import React, { useState } from 'react';
import { Code2, Shield, Network, Zap, Database, Lock } from 'lucide-react';

const Architecture: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null);

  const layers = [
    {
      id: 'ui',
      name: 'User Interface Layer',
      icon: '🎨',
      description: 'React-based responsive UI with Tailwind CSS',
      components: [
        'Chat Interface',
        'Marketplace Cards',
        'Business Maps',
        'Navigation Views',
        'Payment Gateway',
        'Settings Panels'
      ]
    },
    {
      id: 'application',
      name: 'Application Layer',
      icon: '⚙️',
      description: 'Core business logic and service management',
      components: [
        'Messaging Service',
        'Business Profile Service',
        'WebRTC Service',
        'Navigation Service',
        'Update Manager',
        'Search Service'
      ]
    },
    {
      id: 'crypto',
      name: 'Cryptography Layer',
      icon: '🔐',
      description: 'X3DH, Double Ratchet, Ed25519 signatures',
      components: [
        'Key Exchange (X3DH)',
        'Message Ratcheting',
        'Signature Verification',
        'License Key Gen',
        'HMAC Validation',
        'Anti-Spoofing'
      ]
    },
    {
      id: 'zkp',
      name: 'Zero-Knowledge Proofs',
      icon: '📐',
      description: '12 Circom circuits for anti-trafficking verification',
      components: [
        'Circuit Compilation',
        'Proof Generation',
        'Proof Verification',
        'Fraud Detection',
        'Pattern Matching',
        'Anonymity Proofs'
      ]
    },
    {
      id: 'p2p',
      name: 'P2P Network Layer',
      icon: '🌐',
      description: 'LibP2P mesh networking with GossipSub',
      components: [
        'Peer Discovery',
        'Message Routing',
        'Business Sync',
        'Group Management',
        'PubSub Topics',
        'Connection Management'
      ]
    },
    {
      id: 'storage',
      name: 'Storage Layer',
      icon: '💾',
      description: 'IndexedDB, LocalStorage, IPFS',
      components: [
        'IndexedDB Encrypted',
        'LocalStorage Keys',
        'IPFS File Storage',
        'Cache API',
        'Service Worker',
        'Offline Queue'
      ]
    }
  ];

  const systems = [
    { name: 'Verification System', status: '✓ Live', desc: 'CRN validation with Companies House' },
    { name: 'License System', status: '✓ Live', desc: 'Cryptographic key generation & validation' },
    { name: 'Update System', status: '✓ Live', desc: 'Genesis server with IPFS delta updates' },
    { name: 'Fraud Detection', status: '✓ Live', desc: '7-layer ZKP anti-trafficking shield' },
    { name: 'Marketplace Sync', status: '✓ Live', desc: 'P2P business profile synchronization' },
    { name: 'Navigation Engine', status: '✓ Live', desc: 'Geodesic routing with transit planning' }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 lg:py-24">
      {/* Hero */}
      <section className="text-center mb-24">
        <h1 className="text-5xl lg:text-6xl font-display font-black mb-6 tracking-tighter glow-cyan text-white">
          SYSTEM ARCHITECTURE
        </h1>
        <p className="text-sm font-mono text-white/60 mb-8 tracking-[0.4em] uppercase max-w-3xl mx-auto">
          6-layer decentralized architecture. Open-source. Peer-reviewed cryptography. ZKP-verified anti-trafficking.
        </p>
      </section>

      {/* System Overview Diagram */}
      <section className="mb-24">
        <h2 className="text-2xl font-display font-black mb-12 text-primary glow-cyan uppercase">System Layers</h2>
        <div className="space-y-3">
          {layers.map((layer, i) => (
            <div key={layer.id}>
              <button
                onClick={() => setSelectedLayer(selectedLayer === layer.id ? null : layer.id)}
                className="w-full p-6 spatial-glass border border-primary/20 hover:border-primary/60 transition-all text-left"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-3xl">{layer.icon}</div>
                    <div>
                      <h3 className="font-mono font-bold text-white uppercase tracking-wider">{layer.name}</h3>
                      <p className="text-[9px] font-mono text-white/40 mt-1">{layer.description}</p>
                    </div>
                  </div>
                  <div className="text-primary text-xl">
                    {selectedLayer === layer.id ? '▼' : '▶'}
                  </div>
                </div>
              </button>

              {selectedLayer === layer.id && (
                <div className="bg-dark/40 border border-primary/10 border-t-0 p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {layer.components.map((comp, j) => (
                      <div
                        key={j}
                        className="p-3 bg-dark/60 border border-primary/10 rounded text-center"
                      >
                        <div className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">
                          {comp}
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

      {/* Data Flow */}
      <section className="mb-24 border-t border-primary/10 pt-20">
        <h2 className="text-2xl font-display font-black mb-12 text-primary glow-cyan uppercase">Data Flow</h2>
        
        <div className="space-y-8">
          {[
            {
              title: 'Message Encryption',
              flow: [
                'User types message',
                'X3DH key agreement',
                'Double Ratchet (KDF)',
                'ChaCha20-Poly1305',
                'Peer receives message',
                'Automatic ratcheting'
              ]
            },
            {
              title: 'Business Verification',
              flow: [
                'User enters CRN',
                'Companies House lookup',
                '7-layer fraud checks',
                'ZKP proof generation',
                'License key creation',
                'P2P broadcast sync'
              ]
            },
            {
              title: 'App Updates',
              flow: [
                'Genesis server check',
                'Version comparison',
                'Delta IPFS fetch',
                'Hash verification',
                'Service worker install',
                'User notification'
              ]
            }
          ].map((flow, i) => (
            <div key={i} className="spatial-glass p-8 border border-primary/20">
              <h3 className="font-mono font-bold text-primary uppercase tracking-wider mb-6">{flow.title}</h3>
              <div className="space-y-2">
                {flow.flow.map((step, j) => (
                  <div key={j} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                      {j + 1}
                    </div>
                    <div className="font-mono text-[10px] text-white/70 flex-1">{step}</div>
                    {j < flow.flow.length - 1 && (
                      <div className="text-primary font-bold">↓</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Systems */}
      <section className="mb-24 border-t border-primary/10 pt-20">
        <h2 className="text-2xl font-display font-black mb-12 text-primary glow-cyan uppercase">Core Systems Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systems.map((sys, i) => (
            <div key={i} className="spatial-glass p-6 border border-secondary/30 bg-dark/20">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-mono font-bold text-white uppercase tracking-wider">{sys.name}</h3>
                <span className="text-secondary font-bold text-sm">{sys.status}</span>
              </div>
              <p className="text-[9px] font-mono text-white/60">{sys.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section className="border-t border-primary/10 pt-20">
        <h2 className="text-2xl font-display font-black mb-12 text-primary glow-cyan uppercase">Architecture Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              icon: '🔐',
              title: 'Decentralization',
              desc: 'No central server. Peers communicate directly. Business data syncs across P2P network.'
            },
            {
              icon: '🛡️',
              title: 'Zero-Knowledge',
              desc: '12 ZKP circuits for anti-trafficking. Verify without reading. Fraud detection without content access.'
            },
            {
              icon: '⚡',
              title: 'Offline-First',
              desc: 'Service worker caches everything. Works offline. Automatic sync when reconnected.'
            },
            {
              icon: '🔑',
              title: 'Cryptographic Proof',
              desc: 'Every key verified via HMAC. Every update signed. No spoofing possible.'
            },
            {
              icon: '📱',
              title: 'Cross-Platform',
              desc: 'Windows, macOS, Linux, iOS PWA, Android. Same experience everywhere.'
            },
            {
              icon: '🚀',
              title: 'Fast Updates',
              desc: 'IPFS delta updates. Zero-downtime. Users get notified automatically.'
            }
          ].map((principle, i) => (
            <div key={i} className="spatial-glass p-6 border border-primary/20 flex gap-4">
              <div className="text-3xl min-w-[50px]">{principle.icon}</div>
              <div>
                <h4 className="font-mono font-bold text-white uppercase tracking-wider mb-2">{principle.title}</h4>
                <p className="text-[9px] font-mono text-white/60 leading-relaxed">{principle.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Architecture;
