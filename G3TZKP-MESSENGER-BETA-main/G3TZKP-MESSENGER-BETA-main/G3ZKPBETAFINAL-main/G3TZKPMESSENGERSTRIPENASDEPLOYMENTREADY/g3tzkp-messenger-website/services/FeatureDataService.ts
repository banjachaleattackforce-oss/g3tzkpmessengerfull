export interface Feature {
  id: string;
  name: string;
  category: string;
  description: string;
  tier: 'app' | 'business' | 'both';
  platform: string[];
  status: 'live' | 'beta' | 'roadmap';
}

export interface FeatureCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: Feature[];
}

class FeatureDataService {
  private features: Feature[] = [
    // Messaging
    { id: 'msg-p2p', name: 'P2P Direct Messaging', category: 'messaging', description: 'End-to-end encrypted messages', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'msg-group', name: 'Group Messaging', category: 'messaging', description: 'Multi-user conversations', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'msg-voice', name: 'Voice Messages', category: 'messaging', description: 'Record and send voice notes', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'msg-location', name: 'Location Sharing', category: 'messaging', description: 'Share real-time location', tier: 'app', platform: ['web', 'ios', 'android'], status: 'live' },
    { id: 'msg-emergency', name: 'Emergency Messaging', category: 'messaging', description: 'Priority messaging service', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },

    // Calling
    { id: 'call-voice', name: 'Voice Calls', category: 'calling', description: 'WebRTC voice calls', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'call-video', name: 'Video Calls', category: 'calling', description: 'HD video calling', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'call-screen', name: 'Screen Sharing', category: 'calling', description: 'Share your screen', tier: 'app', platform: ['web', 'desktop'], status: 'live' },
    { id: 'call-record', name: 'Call Recording', category: 'calling', description: 'Record calls locally', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'call-group', name: 'Group Video', category: 'calling', description: 'Multi-participant video', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'beta' },

    // Business
    { id: 'biz-profile', name: 'Business Profile', category: 'business', description: 'Create verified business listing', tier: 'business', platform: ['web', 'ios', 'android'], status: 'live' },
    { id: 'biz-catalog', name: 'Product Catalog', category: 'business', description: 'List unlimited products', tier: 'business', platform: ['web', 'ios', 'android'], status: 'live' },
    { id: 'biz-map', name: 'Business Maps', category: 'business', description: 'Interactive location mapping', tier: 'business', platform: ['web', 'ios', 'android'], status: 'live' },
    { id: 'biz-gallery', name: 'Photo Gallery', category: 'business', description: '9 photo maximum per business', tier: 'business', platform: ['web', 'ios', 'android'], status: 'live' },
    { id: 'biz-hours', name: 'Business Hours', category: 'business', description: 'Set operating hours', tier: 'business', platform: ['web', 'ios', 'android'], status: 'live' },

    // Verification
    { id: 'verify-crn', name: 'CRN Verification', category: 'verification', description: 'Companies House validation', tier: 'business', platform: ['web'], status: 'live' },
    { id: 'verify-fraud', name: 'Fraud Detection', category: 'verification', description: '7-layer ZKP detection', tier: 'business', platform: ['web'], status: 'live' },
    { id: 'verify-trust', name: 'Trust Score', category: 'verification', description: 'Peer-computed rating', tier: 'business', platform: ['web', 'ios', 'android'], status: 'live' },

    // Navigation
    { id: 'nav-geodesic', name: 'Geodesic Navigation', category: 'navigation', description: 'Spherical routing', tier: 'app', platform: ['ios', 'android', 'desktop'], status: 'live' },
    { id: 'nav-transit', name: 'Transit Planning', category: 'navigation', description: 'European public transport', tier: 'app', platform: ['web', 'ios', 'android'], status: 'live' },
    { id: 'nav-realtime', name: 'Real-time Navigation', category: 'navigation', description: 'Live turn-by-turn', tier: 'app', platform: ['web', 'ios', 'android'], status: 'live' },
    { id: 'nav-offline', name: 'Offline Maps', category: 'navigation', description: 'Download maps', tier: 'app', platform: ['ios', 'android'], status: 'live' },
    { id: 'nav-voice', name: 'Voice Navigation', category: 'navigation', description: 'Audio directions', tier: 'app', platform: ['ios', 'android', 'desktop'], status: 'live' },

    // Security
    { id: 'sec-e2e', name: 'End-to-End Encryption', category: 'security', description: 'All messages encrypted', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'sec-x3dh', name: 'X3DH Exchange', category: 'security', description: 'Triple Diffie-Hellman', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'sec-ratchet', name: 'Double Ratchet', category: 'security', description: 'Forward secrecy', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'sec-zkp', name: 'ZKP Proofs', category: 'security', description: '12 compiled circuits', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },

    // Updates
    { id: 'upd-auto', name: 'Automatic Updates', category: 'updates', description: 'Check for new versions', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'upd-delta', name: 'Delta Updates', category: 'updates', description: 'Efficient IPFS delivery', tier: 'app', platform: ['web', 'ios', 'android', 'desktop'], status: 'live' },
    { id: 'upd-history', name: 'Version History', category: 'updates', description: 'Track version changes', tier: 'app', platform: ['web'], status: 'live' }
  ];

  private categories: FeatureCategory[] = [
    {
      id: 'messaging',
      name: 'Messaging',
      icon: '💬',
      description: 'End-to-end encrypted messaging',
      features: this.features.filter(f => f.category === 'messaging')
    },
    {
      id: 'calling',
      name: 'Calling',
      icon: '☎️',
      description: 'Voice and video calls',
      features: this.features.filter(f => f.category === 'calling')
    },
    {
      id: 'business',
      name: 'Business',
      icon: '🏪',
      description: 'Marketplace features',
      features: this.features.filter(f => f.category === 'business')
    },
    {
      id: 'verification',
      name: 'Verification',
      icon: '✓',
      description: 'Business verification',
      features: this.features.filter(f => f.category === 'verification')
    },
    {
      id: 'navigation',
      name: 'Navigation',
      icon: '🗺️',
      description: 'Maps and routing',
      features: this.features.filter(f => f.category === 'navigation')
    },
    {
      id: 'security',
      name: 'Security',
      icon: '🔐',
      description: 'Encryption and privacy',
      features: this.features.filter(f => f.category === 'security')
    },
    {
      id: 'updates',
      name: 'Updates',
      icon: '🚀',
      description: 'App update management',
      features: this.features.filter(f => f.category === 'updates')
    }
  ];

  getAllFeatures(): Feature[] {
    return this.features;
  }

  getFeaturesByCategory(category: string): Feature[] {
    return this.features.filter(f => f.category === category);
  }

  getFeaturesByTier(tier: 'app' | 'business' | 'both'): Feature[] {
    return this.features.filter(f => f.tier === tier || f.tier === 'both');
  }

  getFeaturesByPlatform(platform: string): Feature[] {
    return this.features.filter(f => f.platform.includes(platform));
  }

  getAllCategories(): FeatureCategory[] {
    return this.categories;
  }

  getCategoryById(id: string): FeatureCategory | undefined {
    return this.categories.find(c => c.id === id);
  }

  getFeatureById(id: string): Feature | undefined {
    return this.features.find(f => f.id === id);
  }

  getStats() {
    return {
      totalFeatures: this.features.length,
      liveFeatures: this.features.filter(f => f.status === 'live').length,
      betaFeatures: this.features.filter(f => f.status === 'beta').length,
      roadmapFeatures: this.features.filter(f => f.status === 'roadmap').length,
      appFeatures: this.features.filter(f => f.tier === 'app').length,
      businessFeatures: this.features.filter(f => f.tier === 'business').length,
      platforms: ['web', 'ios', 'android', 'desktop']
    };
  }
}

export const featureDataService = new FeatureDataService();
