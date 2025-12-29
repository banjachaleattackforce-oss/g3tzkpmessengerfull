
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PaymentGateway from '../components/PaymentGateway';
import { licenseManager } from '../services';

const Pricing: React.FC = () => {
  const [isPaying, setIsPaying] = useState(false);
  const [hasLicense, setHasLicense] = useState(false);
  const [licenseType, setLicenseType] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<'app' | 'business' | 'bundle'>('app');

  useEffect(() => {
    checkLicense();
  }, []);

  const checkLicense = async () => {
    const status = await licenseManager.getLicenseStatus();
    if (status.valid) {
      setHasLicense(true);
      setLicenseType(status.type);
    }
  };

  const handlePaymentSuccess = (licenseKey: string) => {
    setHasLicense(true);
    setLicenseType('lifetime');
    window.location.hash = '#/download';
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 spatial-container">
      <div className="text-center mb-24">
        <h1 className="text-5xl font-display font-black mb-6 tracking-tighter uppercase glow-cyan">Protocol Licensing</h1>
        <p className="text-white/40 text-sm tracking-[0.3em] uppercase">One Payment. Absolute Sovereignty. Infinite Duration.</p>
      </div>

      {/* Tier Selection */}
      <div className="flex flex-col md:flex-row gap-4 mb-16 justify-center">
        {[
          { id: 'app', label: 'App License', icon: '💬' },
          { id: 'business', label: 'Business Key', icon: '🏪' },
          { id: 'bundle', label: 'Bundle', icon: '⭐' }
        ].map((tier) => (
          <button
            key={tier.id}
            onClick={() => setSelectedTier(tier.id as 'app' | 'business' | 'bundle')}
            className={`px-6 py-3 font-mono font-black text-xs tracking-[0.2em] transition-all uppercase border ${
              selectedTier === tier.id
                ? 'bg-primary text-dark border-primary glow-cyan shadow-[0_0_20px_rgba(0,243,255,0.4)]'
                : 'border-primary/30 text-primary/60 hover:border-primary/60 hover:text-primary'
            }`}
          >
            <span className="mr-2">{tier.icon}</span>
            {tier.label}
          </button>
        ))}
      </div>

      {/* Quick Tier Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { id: 'app', price: '£30', title: 'App License', desc: 'Full messaging, calls, navigation' },
          { id: 'business', price: '£10', title: 'Business Key', desc: 'Per business, marketplace listing' },
          { id: 'bundle', price: '£39', title: 'Bundle', desc: 'App + 5 businesses, best value' }
        ].map((tier) => (
          <div key={tier.id} className={`spatial-glass p-6 border transition-all ${selectedTier === tier.id ? 'border-primary/50 bg-primary/5' : 'border-white/10'}`}>
            <div className="text-xl font-display font-black text-white mb-2">{tier.price}</div>
            <h3 className={`font-mono font-black text-xs tracking-widest uppercase mb-2 ${selectedTier === tier.id ? 'text-primary glow-cyan' : 'text-white/60'}`}>{tier.title}</h3>
            <p className="text-white/50 text-[10px] font-mono">{tier.desc}</p>
          </div>
        ))}
      </div>

      {hasLicense && licenseType === 'lifetime' ? (
        <div className="spatial-glass p-16 rounded-lg border-secondary/40 bg-gradient-to-br from-secondary/10 to-transparent relative text-center">
          <div className="w-20 h-20 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-display font-black text-white mb-4">LICENSE_ACTIVE</h2>
          <p className="text-white/60 font-mono text-sm mb-8">
            Your lifetime license is verified and active.
          </p>
          <button
            onClick={() => window.location.hash = '#/download'}
            className="px-12 py-4 bg-secondary text-dark font-black text-lg tracking-widest uppercase hover:brightness-110 transition-all"
          >
            DOWNLOAD_G3ZKP
          </button>
        </div>
      ) : (
        <div className="spatial-glass p-16 rounded-lg border-primary/40 bg-gradient-to-br from-primary/10 to-transparent relative group">
          <div className="absolute top-0 right-0 p-6">
            <div className="bg-secondary text-dark text-[10px] font-black px-4 py-1 skew-x-[-12deg] tracking-widest shadow-[0_0_15px_rgba(0,204,136,0.4)]">
              <span className="block skew-x-[12deg]">
                {selectedTier === 'app' ? 'APP_LICENSE' : selectedTier === 'business' ? 'BUSINESS_KEY' : 'BUNDLE_OFFER'}
              </span>
            </div>
          </div>
          
          <div className="mb-12">
            <div className="text-8xl font-display font-black text-white mb-2 tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              {selectedTier === 'app' ? '£30' : selectedTier === 'business' ? '£10' : '£39'}
            </div>
            <p className="text-primary font-black tracking-[0.4em] text-sm uppercase">
              {selectedTier === 'app' ? 'LIFETIME_ENCRYPTION_GRANT' : selectedTier === 'business' ? 'PER_BUSINESS_VERIFICATION' : 'COMPLETE_BUNDLE_OFFER'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {selectedTier === 'app' ? (
              <>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">P2P_MESSAGING</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">VOICE_VIDEO_CALLS</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">NAVIGATION</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">AUTO_UPDATES</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">END_TO_END_ENCRYPT</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">LIFETIME_ACCESS</span></div>
              </>
            ) : selectedTier === 'business' ? (
              <>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">BUSINESS_PROFILE</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">PRODUCT_CATALOG</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">LOCATION_MAPPING</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">FRAUD_SHIELD</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">CRN_VERIFIED</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">P2P_SYNC</span></div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">APP_LICENSE</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">5_BUSINESSES</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">FULL_MARKETPLACE</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">ALL_FEATURES</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">LIFETIME_ACCESS</span></div>
                <div className="flex items-center gap-4 text-white/70"><svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg><span className="font-display font-bold tracking-widest text-xs uppercase">BEST_VALUE</span></div>
              </>
            )}
          </div>

          {!isPaying ? (
            <button
              onClick={() => setIsPaying(true)}
              className="w-full py-6 bg-primary text-white font-black text-2xl rounded-none skew-x-[-8deg] hover:scale-[1.02] transition-all shadow-[0_0_40px_rgba(0,136,255,0.2)]"
            >
              <span className="block skew-x-[8deg]">
                {selectedTier === 'app' ? 'BUY_NOW' : selectedTier === 'business' ? 'VERIFY_BUSINESS' : 'GET_BUNDLE'}
              </span>
            </button>
          ) : (
            <div className="animate-in fade-in zoom-in duration-500">
               <PaymentGateway 
                 amount={selectedTier === 'app' ? 30 : selectedTier === 'business' ? 10 : 39} 
                 onSuccess={handlePaymentSuccess} 
                 onCancel={() => setIsPaying(false)} 
               />
            </div>
          )}
        </div>
      )}

      <div className="mt-16 text-center">
        <p className="text-white/60 font-mono text-xs mb-4">Need help choosing? View the complete pricing comparison.</p>
        <Link 
          to="/pricing-detailed"
          className="inline-block px-8 py-3 border border-primary/40 text-primary font-mono text-xs font-black tracking-[0.2em] hover:bg-primary/10 transition-all uppercase"
        >
          DETAILED_COMPARISON →
        </Link>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-10 opacity-30">
        {['STRIPE', 'BITCOIN', 'SOLANA', 'ETHEREUM'].map(m => (
          <span key={m} className="text-[10px] font-black tracking-[0.4em]">{m}</span>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-[10px] text-white/20 font-mono uppercase tracking-widest">
          ZKP Cryptographic License Verification • No Central Server • Privacy Preserved
        </p>
      </div>
    </div>
  );
};

export default Pricing;
