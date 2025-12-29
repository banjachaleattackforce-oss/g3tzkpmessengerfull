export interface ArchitectureLayer {
  id: string;
  name: string;
  icon: string;
  description: string;
  components: string[];
  responsibility: string;
}

export interface SystemIntegration {
  name: string;
  status: 'live' | 'beta' | 'planned';
  description: string;
}

class ArchitectureDataService {
  private layers: ArchitectureLayer[] = [
    {
      id: 'ui',
      name: 'User Interface Layer',
      icon: '🎨',
      description: 'React-based responsive UI with Tailwind CSS styling',
      components: [
        'Chat Interface',
        'Marketplace Cards',
        'Business Maps',
        'Navigation Views',
        'Payment Gateway',
        'Settings Panels',
        'Profile Management'
      ],
      responsibility: 'User interaction, data visualization, form handling'
    },
    {
      id: 'application',
      name: 'Application Layer',
      icon: '⚙️',
      description: 'Core business logic and service orchestration',
      components: [
        'Messaging Service',
        'Business Profile Service',
        'WebRTC Service',
        'Navigation Service',
        'Update Manager',
        'Search Service',
        'Group Management',
        'File Upload Service'
      ],
      responsibility: 'Business logic, data processing, service coordination'
    },
    {
      id: 'crypto',
      name: 'Cryptography Layer',
      icon: '🔐',
      description: 'X3DH, Double Ratchet, Ed25519 signatures, anti-spoofing',
      components: [
        'Key Exchange (X3DH)',
        'Message Ratcheting',
        'Signature Verification',
        'License Key Generation',
        'HMAC Validation',
        'Anti-Spoofing System'
      ],
      responsibility: 'Encryption, key management, signature verification'
    },
    {
      id: 'zkp',
      name: 'Zero-Knowledge Proofs',
      icon: '📐',
      description: '12 Circom circuits for anti-trafficking and verification',
      components: [
        'Circuit Compilation',
        'Proof Generation',
        'Proof Verification',
        'Fraud Detection Logic',
        'Pattern Matching',
        'Anonymity Proofs'
      ],
      responsibility: 'ZKP generation, verification, fraud detection'
    },
    {
      id: 'p2p',
      name: 'P2P Network Layer',
      icon: '🌐',
      description: 'LibP2P mesh networking with GossipSub pubsub',
      components: [
        'Peer Discovery',
        'Message Routing',
        'Business Sync',
        'Group Management',
        'PubSub Topics',
        'Connection Management',
        'Conflict Resolution'
      ],
      responsibility: 'P2P networking, message routing, peer coordination'
    },
    {
      id: 'storage',
      name: 'Storage Layer',
      icon: '💾',
      description: 'IndexedDB, LocalStorage, IPFS, Cache API',
      components: [
        'IndexedDB Encrypted',
        'LocalStorage Keys',
        'IPFS File Storage',
        'Cache API',
        'Service Worker',
        'Offline Queue',
        'Sync Manager'
      ],
      responsibility: 'Data persistence, offline storage, sync management'
    }
  ];

  private integrations: SystemIntegration[] = [
    {
      name: 'Verification System',
      status: 'live',
      description: 'CRN validation with Companies House API integration'
    },
    {
      name: 'License System',
      status: 'live',
      description: 'Cryptographic key generation and validation'
    },
    {
      name: 'Update System',
      status: 'live',
      description: 'Genesis server with IPFS delta updates'
    },
    {
      name: 'Fraud Detection',
      status: 'live',
      description: '7-layer ZKP anti-trafficking shield'
    },
    {
      name: 'Marketplace Sync',
      status: 'live',
      description: 'P2P business profile synchronization'
    },
    {
      name: 'Navigation Engine',
      status: 'live',
      description: 'Geodesic routing with transit planning'
    },
    {
      name: 'WebRTC Calling',
      status: 'live',
      description: 'Voice and video calling with encryption'
    },
    {
      name: 'Payment Gateway',
      status: 'live',
      description: 'Stripe and cryptocurrency payment integration'
    }
  ];

  private dataFlows = [
    {
      name: 'Message Encryption',
      steps: [
        'User types message',
        'X3DH key agreement',
        'Double Ratchet KDF',
        'ChaCha20-Poly1305 encryption',
        'Peer receives encrypted message',
        'Automatic key ratcheting'
      ]
    },
    {
      name: 'Business Verification',
      steps: [
        'User enters CRN',
        'Companies House lookup',
        '7-layer fraud checks',
        'ZKP proof generation',
        'License key creation',
        'P2P broadcast sync'
      ]
    },
    {
      name: 'App Updates',
      steps: [
        'Genesis server check',
        'Version comparison',
        'Delta IPFS fetch',
        'Hash verification',
        'Service worker install',
        'User notification'
      ]
    }
  ];

  private principles = [
    {
      icon: '🔐',
      title: 'Decentralization',
      description: 'No central server. Peers communicate directly. Business data syncs P2P.'
    },
    {
      icon: '🛡️',
      title: 'Zero-Knowledge',
      description: '12 ZKP circuits. Verify without reading. Fraud detection without content access.'
    },
    {
      icon: '⚡',
      title: 'Offline-First',
      description: 'Service worker caches everything. Works offline. Automatic sync when reconnected.'
    },
    {
      icon: '🔑',
      title: 'Cryptographic Proof',
      description: 'Every key verified via HMAC. Every update signed. No spoofing possible.'
    },
    {
      icon: '📱',
      title: 'Cross-Platform',
      description: 'Windows, macOS, Linux, iOS PWA, Android. Same experience everywhere.'
    },
    {
      icon: '🚀',
      title: 'Fast Updates',
      description: 'IPFS delta updates. Zero-downtime. Users notified automatically.'
    }
  ];

  getAllLayers(): ArchitectureLayer[] {
    return this.layers;
  }

  getLayerById(id: string): ArchitectureLayer | undefined {
    return this.layers.find(l => l.id === id);
  }

  getAllIntegrations(): SystemIntegration[] {
    return this.integrations;
  }

  getIntegrationsByStatus(status: 'live' | 'beta' | 'planned'): SystemIntegration[] {
    return this.integrations.filter(i => i.status === status);
  }

  getDataFlows() {
    return this.dataFlows;
  }

  getDataFlowByName(name: string) {
    return this.dataFlows.find(df => df.name === name);
  }

  getPrinciples() {
    return this.principles;
  }

  getSystemStats() {
    return {
      layers: this.layers.length,
      totalComponents: this.layers.reduce((sum, l) => sum + l.components.length, 0),
      integrations: this.integrations.length,
      liveIntegrations: this.integrations.filter(i => i.status === 'live').length,
      betaIntegrations: this.integrations.filter(i => i.status === 'beta').length,
      zkpCircuits: 12,
      supportedPlatforms: ['Web', 'iOS', 'Android', 'Windows', 'macOS', 'Linux'],
      cryptoSchemes: ['X3DH', 'Double Ratchet', 'ChaCha20-Poly1305', 'Ed25519']
    };
  }

  getSecurityFeaturesCount() {
    return {
      encryptionMethods: 4,
      keyManagementLayers: 6,
      antiTamperingMechanisms: 3,
      verificationLayers: 7
    };
  }

  getComponentsByLayer(layerId: string): string[] {
    const layer = this.getLayerById(layerId);
    return layer ? layer.components : [];
  }

  getFullArchitectureView() {
    return {
      layers: this.layers,
      integrations: this.integrations,
      dataFlows: this.dataFlows,
      principles: this.principles,
      stats: this.getSystemStats()
    };
  }
}

export const architectureDataService = new ArchitectureDataService();
