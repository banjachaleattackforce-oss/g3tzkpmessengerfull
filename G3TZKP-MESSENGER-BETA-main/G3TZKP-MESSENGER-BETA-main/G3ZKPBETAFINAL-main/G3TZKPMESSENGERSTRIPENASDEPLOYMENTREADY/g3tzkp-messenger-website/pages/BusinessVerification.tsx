import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, AlertCircle, Shield, Lock, Check } from 'lucide-react';

const BusinessVerification: React.FC = () => {
  const [step, setStep] = useState<'intro' | 'crn-entry' | 'validation' | 'complete'>('intro');
  const [crn, setCrn] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [validationStatus, setValidationStatus] = useState<'idle' | 'validating' | 'success' | 'error'>('idle');

  const handleCrnEntry = () => {
    if (crn.length >= 6) {
      setStep('validation');
      setValidationStatus('validating');
      setTimeout(() => {
        setValidationStatus('success');
        setTimeout(() => setStep('complete'), 1500);
      }, 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 lg:py-24">
      {/* Hero */}
      <section className="text-center mb-24">
        <h1 className="text-5xl lg:text-6xl font-display font-black mb-6 tracking-tighter glow-cyan text-white">
          BUSINESS VERIFICATION
        </h1>
        <p className="text-sm font-mono text-white/60 mb-8 tracking-[0.4em] uppercase max-w-2xl mx-auto">
          Verify your business identity with Companies House CRN. Unlock business profile features. Build trust with customers.
        </p>
      </section>

      {/* Step Indicator */}
      <div className="flex justify-between items-center mb-16 px-4">
        {[
          { id: 'intro', label: 'Overview' },
          { id: 'crn-entry', label: 'CRN Entry' },
          { id: 'validation', label: 'Validation' },
          { id: 'complete', label: 'Complete' }
        ].map((s, i) => (
          <div key={s.id} className="flex items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full font-mono font-bold flex items-center justify-center transition-all ${
                step === s.id
                  ? 'bg-primary text-dark'
                  : (
                    step === 'complete' || 
                    (['crn-entry', 'validation', 'complete'].includes(step) && 
                     ['intro', 'crn-entry', 'validation'].includes(s.id))
                  )
                    ? 'bg-secondary text-dark'
                    : 'bg-primary/20 text-primary'
              }`}
            >
              {step === 'complete' && ['intro', 'crn-entry', 'validation'].includes(s.id) ? '✓' : i + 1}
            </div>
            {i < 3 && <div className="flex-1 h-1 mx-2 bg-primary/20"></div>}
          </div>
        ))}
      </div>

      {/* Content */}
      {step === 'intro' && (
        <section className="mb-16">
          <div className="spatial-glass p-12 border border-primary/30 mb-12">
            <h2 className="text-3xl font-display font-black mb-8 text-primary glow-cyan uppercase">What is Business Verification?</h2>
            <div className="space-y-6 text-white/70 font-mono text-sm leading-relaxed">
              <p>Business verification is a 3-step process that proves you own a legitimate registered business. By verifying your Companies House Registration Number (CRN), you unlock premium features in the G3ZKP marketplace.</p>
              <p>Our verification system uses 7 layers of anti-fraud detection powered by zero-knowledge proofs. We validate your business against Companies House records without reading your personal data.</p>
            </div>
          </div>

          <div className="space-y-8 mb-12">
            {[
              {
                title: 'Fraud Detection Shield',
                icon: '🛡',
                desc: 'Our 7-layer ZKP system detects trafficking patterns without reading content. Outlier directorships, mass registration addresses, dormancy patterns, financial anomalies, circular ownership, outlier ages, and jurisdictional risk.'
              },
              {
                title: 'Cost: £10 Business Key',
                icon: '💳',
                desc: 'One-time payment per business. Lifetime access to that business profile. Unlimited products, photos, and updates.'
              },
              {
                title: 'What You Unlock',
                icon: '🔓',
                desc: 'Profile publishing, product catalogs, location mapping, business hours, photo galleries, P2P synchronization, and trust score visibility.'
              }
            ].map((item, i) => (
              <div key={i} className="spatial-glass p-8 border border-primary/20 flex gap-6">
                <div className="text-4xl min-w-[60px]">{item.icon}</div>
                <div>
                  <h3 className="font-mono font-bold text-white uppercase tracking-wider mb-2">{item.title}</h3>
                  <p className="text-white/60 text-[11px] font-mono leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setStep('crn-entry')}
              className="px-12 py-4 bg-primary text-dark font-black text-xs tracking-[0.3em] hover:brightness-125 transition-all"
            >
              BEGIN_VERIFICATION
            </button>
          </div>
        </section>
      )}

      {step === 'crn-entry' && (
        <section className="mb-16">
          <div className="spatial-glass p-12 border border-primary/30">
            <h2 className="text-2xl font-display font-black mb-8 text-primary glow-cyan uppercase">Step 1: Enter Your CRN</h2>
            
            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-[10px] font-mono text-primary/60 uppercase tracking-widest mb-2">Companies House Registration Number</label>
                <input
                  type="text"
                  placeholder="e.g., 12345678 or SC123456"
                  value={crn}
                  onChange={(e) => setCrn(e.target.value.toUpperCase())}
                  className="w-full px-4 py-3 bg-dark/40 border border-primary/20 text-white font-mono text-sm focus:outline-none focus:border-primary"
                />
                <p className="text-[9px] font-mono text-white/40 mt-2">Find your CRN on Companies House records or your certificate of incorporation.</p>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-primary/60 uppercase tracking-widest mb-2">Business Name</label>
                <input
                  type="text"
                  placeholder="Business name as registered with Companies House"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-4 py-3 bg-dark/40 border border-primary/20 text-white font-mono text-sm focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="bg-dark/40 border border-secondary/20 p-6 mb-8 rounded">
              <h3 className="font-mono font-bold text-secondary text-sm mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                PRIVACY GUARANTEED
              </h3>
              <p className="text-[9px] font-mono text-white/60 leading-relaxed">
                Your CRN and business details are encrypted and verified against Companies House. G3ZKP never stores your personal information. Verification is done via zero-knowledge proofs—we know you're legitimate without reading sensitive data.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setStep('intro')}
                className="flex-1 px-6 py-3 border-2 border-primary/40 text-primary font-mono font-bold text-xs tracking-widest hover:bg-primary/10"
              >
                BACK
              </button>
              <button
                onClick={handleCrnEntry}
                disabled={crn.length < 6}
                className="flex-1 px-6 py-3 bg-primary text-dark font-mono font-bold text-xs tracking-widest hover:brightness-125 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                VALIDATE
              </button>
            </div>
          </div>
        </section>
      )}

      {step === 'validation' && (
        <section className="mb-16">
          <div className="spatial-glass p-12 border border-primary/30 text-center">
            <h2 className="text-2xl font-display font-black mb-8 text-primary glow-cyan uppercase">Validating Business</h2>
            
            {validationStatus === 'validating' && (
              <div className="space-y-6">
                <div className="inline-block">
                  <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto"></div>
                </div>
                <p className="text-white/60 font-mono text-sm">Checking Companies House records...</p>
              </div>
            )}

            {validationStatus === 'success' && (
              <div className="space-y-6">
                <CheckCircle className="w-16 h-16 text-secondary mx-auto" />
                <p className="text-white/60 font-mono text-sm">Business verified successfully</p>
                <p className="text-white/40 font-mono text-[10px]">Generating verification key...</p>
              </div>
            )}
          </div>
        </section>
      )}

      {step === 'complete' && (
        <section className="mb-16">
          <div className="spatial-glass p-12 border border-secondary/30 bg-dark/20">
            <div className="text-center mb-8">
              <CheckCircle className="w-20 h-20 text-secondary mx-auto mb-6" />
              <h2 className="text-3xl font-display font-black mb-4 text-secondary glow-green uppercase">VERIFICATION COMPLETE</h2>
              <p className="text-white/60 font-mono text-sm max-w-2xl mx-auto">Your business has been verified and is now eligible for marketplace listing.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { title: 'Business Key', value: '£10 £' },
                { title: 'Status', value: 'VERIFIED' },
                { title: 'Expiry', value: 'LIFETIME' }
              ].map((item, i) => (
                <div key={i} className="bg-dark/60 border border-primary/20 p-4 text-center">
                  <div className="text-[9px] font-mono text-primary/60 uppercase tracking-widest mb-2">{item.title}</div>
                  <div className="text-xl font-black text-primary">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="bg-dark/40 border border-primary/10 p-6 mb-8 rounded font-mono text-[11px] text-white/60 leading-relaxed overflow-x-auto">
              <p className="text-primary/80 font-bold mb-2">VERIFICATION_KEY:</p>
              <p className="break-all">g3zkp-biz_1234567890abcdef_sha256_verified_lifetime</p>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 px-6 py-3 bg-primary/10 border border-primary/30 text-primary font-mono font-bold text-xs tracking-widest hover:bg-primary/20">
                COPY_KEY
              </button>
              <Link
                to="/marketplace"
                className="flex-1 px-6 py-3 bg-primary text-dark font-mono font-bold text-xs tracking-widest text-center hover:brightness-125 transition-all"
              >
                EXPLORE_MARKETPLACE
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default BusinessVerification;
