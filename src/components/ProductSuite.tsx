import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, ShieldAlert, Database, CheckCircle2, ArrowRight, ArrowUpRight, HelpCircle, Activity, ShieldCheck, Clock, TrendingUp } from 'lucide-react';
import { products } from '../data';
import { Product } from '../types';
import MyProMarketLogo from './MyProMarketLogo';
import MyProReadyHubLogo from './MyProReadyHubLogo';
import MyProClaimsAssistLogo from './MyProClaimsAssistLogo';
import MyProCRMLogo from './MyProCRMLogo';
import { READY_HUB_APP_STORE_BADGE_URL, APP_STORE_BADGE_BLACK_SRC } from './readyHubAppStore';

interface ProductSuiteProps {
  onRequestDemo: (productId: string) => void;
  onLaunchPortal: () => void;
  onLaunchReadyHub: () => void;
  onLaunchClaimAssist: () => void;
  onLaunchCRM: () => void;
}

export default function ProductSuite({ onRequestDemo, onLaunchPortal, onLaunchReadyHub, onLaunchClaimAssist, onLaunchCRM }: ProductSuiteProps) {
  const [selectedProduct, setSelectedProduct] = useState<string>('market');

  return (
    <section id="product-suite" className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#468CDC] bg-[#468CDC]/5 px-3 py-1.5 rounded-full border border-[#468CDC]/15">
            Unified Property Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4">
            The MyPro Products Suite
          </h2>
          <p className="text-lg text-slate-600 mt-4 leading-relaxed">
            The comprehensive ecosystem built for disaster preparedness, detailed property and content inventory, seamless claim documentation, and direct-to-contractor repair assignments.
          </p>
        </div>

        {/* Product Cards Grid */}
        {/* Two columns, MyPro CRM first so it sits left of MyPro Market (Jeff, 2026-12-08) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-16">
          {products.map((product) => {
            const isActive = product.status === 'active' || product.status === 'testing';
            const isBeta = product.status === 'beta';
            
            return (
              <motion.div
                key={product.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className={`flex flex-col h-full rounded-2xl border transition-all relative overflow-hidden ${
                  isActive
                    ? product.id === 'readyhub'
                      ? 'border-cyan-200 bg-slate-50/30 shadow-md ring-1 ring-cyan-50'
                      : 'border-[#468CDC]/30 bg-slate-50/30 shadow-md ring-1 ring-[#468CDC]/10'
                    : 'border-slate-200 bg-white shadow-sm'
                } ${selectedProduct === product.id ? product.id === 'readyhub' ? 'ring-2 ring-cyan-400' : 'ring-2 ring-[#468CDC]' : ''}`}
                onClick={() => setSelectedProduct(product.id)}
              >
                {/* Product Badge */}
                <div className="p-6 pb-0 flex justify-end items-start">
                  <div>
                    {product.status === 'active' ? (
                      <span className="text-xs font-bold bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full uppercase tracking-wider">
                        {product.badge}
                      </span>
                    ) : product.status === 'testing' ? (
                      <span className="text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
                        {product.badge}
                      </span>
                    ) : product.status === 'beta' ? (
                      <span className="text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
                        {product.badge}
                      </span>
                    ) : (
                      <span className="text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1 rounded-full uppercase tracking-wider">
                        {product.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Product logo */}
                <div className="px-6 pt-3 h-24 flex items-center">
                  {product.id === 'crm' && <MyProCRMLogo size="lg" />}
                  {product.id === 'market' && <MyProMarketLogo size="lg" />}
                  {product.id === 'readyhub' && <MyProReadyHubLogo size="lg" />}
                  {product.id === 'claimassist' && <MyProClaimsAssistLogo size="lg" />}
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* The product's logo above already shows its name */}
                    <h3 className="sr-only">{product.name}</h3>
                    <p className={`text-sm font-semibold mt-2 ${product.id === 'readyhub' ? 'text-cyan-600' : product.id === 'claimassist' ? 'text-[#5B2BD9]' : product.id === 'crm' ? 'text-[#2F73C2]' : 'text-[#468CDC]'}`}>
                      {product.tagline}
                    </p>
                    <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Feature bullet list */}
                    <div className="mt-6 space-y-2.5">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Core Capabilities</h4>
                      {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className={`h-4.5 w-4.5 flex-shrink-0 mt-0.5 ${isActive ? product.id === 'readyhub' ? 'text-cyan-500' : 'text-[#468CDC]' : 'text-slate-400'}`} />
                          <span className="text-xs text-slate-700 leading-relaxed font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col space-y-3">
                    {isActive && product.id !== 'readyhub' ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); onLaunchPortal(); }}
                        className="w-full text-center py-3 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-2 shadow-md cursor-pointer bg-[#2F6DB5] hover:bg-[#245A96] shadow-[#2F6DB5]/10"
                      >
                        <span>Launch App</span>
                        <ArrowUpRight className="h-4.5 w-4.5" />
                      </button>
                    ) : product.id === 'readyhub' ? (
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        {/* Apple's official badge (see readyHubAppStore.ts) */}
                        <a
                          href={READY_HUB_APP_STORE_BADGE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex justify-center sm:justify-start flex-shrink-0"
                        >
                          <img src={APP_STORE_BADGE_BLACK_SRC} alt="Download MyPro Ready Hub on the App Store" width={150} height={50} style={{ width: 150, height: 50, objectFit: 'contain' }} />
                        </a>
                        <button
                          onClick={(e) => { e.stopPropagation(); onLaunchReadyHub(); }}
                          className="flex-1 text-center py-3 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-2 shadow-md cursor-pointer bg-cyan-700 hover:bg-cyan-800 shadow-cyan-700/10"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    ) : product.id === 'crm' ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); onLaunchCRM(); }}
                        className="w-full text-center py-3 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-2 shadow-md cursor-pointer bg-[#2F73C2] hover:bg-[#265C9B] shadow-[#2F73C2]/10"
                      >
                        <span>Get Early Access</span>
                        <ArrowRight className="h-4.5 w-4.5" />
                      </button>
                    ) : product.id === 'claimassist' ? (
                      <button
                        onClick={(e) => { e.stopPropagation(); onLaunchClaimAssist(); }}
                        className="w-full text-center py-3 text-white font-bold rounded-xl transition-all flex items-center justify-center space-x-2 shadow-md cursor-pointer bg-[#5B2BD9] hover:bg-[#4A20BE] shadow-[#5B2BD9]/10"
                      >
                        <span>Get Early Access</span>
                        <ArrowRight className="h-4.5 w-4.5" />
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full text-center py-3 bg-slate-100 text-slate-400 font-bold rounded-xl flex items-center justify-center space-x-2 cursor-not-allowed text-xs"
                      >
                        <span>Coming Soon</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
