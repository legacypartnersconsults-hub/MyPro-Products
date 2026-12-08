import { useState } from 'react';
import { BookOpen, CloudLightning, FileText, LifeBuoy, ArrowUpRight, ChevronDown, Palette, Mail } from 'lucide-react';
import MyProMarketLogo from './MyProMarketLogo';
import MyProReadyHubLogo from './MyProReadyHubLogo';
import MyProClaimsAssistLogo from './MyProClaimsAssistLogo';
import MyProCRMLogo from './MyProCRMLogo';

// Resources page (/resources), linked from the main navigation.
// Starter content: the guides are listed as "Coming soon" until each one has
// an article or PDF; set `href` on a guide to make it a live link.

type Guide = { title: string; body: string; href?: string };

const GUIDE_GROUPS: { icon: typeof BookOpen; title: string; guides: Guide[] }[] = [
  {
    icon: CloudLightning,
    title: 'Disaster Preparedness',
    guides: [
      { title: 'Hurricane prep checklist', body: 'What to do in the days and hours before a storm makes landfall.' },
      { title: 'Wildfire readiness guide', body: 'Defensible space, go-bags and evacuation planning.' },
      { title: 'Winter storm & freeze guide', body: 'Protecting pipes, power and people when temperatures drop.' },
    ],
  },
  {
    icon: FileText,
    title: 'Insurance Claims',
    guides: [
      { title: 'How to document damage', body: 'Photos, video and inventories that adjusters can act on.' },
      { title: 'Understanding your policy', body: 'Coverages, limits and deductibles in plain English.' },
      { title: 'Working with your adjuster', body: 'Keeping a clear record of every call, visit and email.' },
    ],
  },
];

const FAQS = [
  {
    q: 'What is MyPro Products?',
    a: 'MyPro Products is a family of apps for property repair, contractor business management, disaster preparedness and claim management: MyPro Market, MyPro CRM, MyPro Ready Hub and MyPro Claim Assist.',
  },
  {
    q: 'Which product is right for me?',
    a: 'Homeowners and renters preparing for a disaster should start with MyPro Ready Hub. If you are working through a home or auto insurance claim, MyPro Claim Assist is built for you. Carriers, property managers and contractors coordinating repairs use MyPro Market, and restoration, roofing and property service contractors can run their whole business on MyPro CRM.',
  },
  {
    q: 'How do I get early access to an upcoming product?',
    a: 'Each product page has a sign-up or early-access form. You can also email our team and we will add you to the list.',
  },
  {
    q: 'How do I contact support?',
    a: 'Call (833) 369-7762 (toll-free) or email jruland@myproproducts.com.',
  },
];

function FaqItem({ q, a }: { q: string; a: string; key?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left font-semibold text-slate-900"
        aria-expanded={open}
      >
        <span>{q}</span>
        <ChevronDown className={`h-5 w-5 text-slate-400 flex-shrink-0 ml-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="pb-4 text-sm text-slate-600 leading-relaxed">{a}</p>}
    </div>
  );
}

interface ResourcesPageProps {
  onLaunchPortal: () => void;
  onLaunchReadyHub: () => void;
  onLaunchClaimAssist: () => void;
  onLaunchCRM: () => void;
}

export default function ResourcesPage({ onLaunchPortal, onLaunchReadyHub, onLaunchClaimAssist, onLaunchCRM }: ResourcesPageProps) {
  const productLinks = [
    { name: 'MyPro CRM', desc: 'CRM for restoration & roofing pros', logo: <MyProCRMLogo showText={false} size="sm" />, onClick: onLaunchCRM, href: '/crm' },
    { name: 'MyPro Market', desc: 'Dispatch & vetting network', logo: <MyProMarketLogo showText={false} size="sm" />, onClick: onLaunchPortal, href: '/market' },
    { name: 'MyPro Ready Hub', desc: 'Disaster prep & AI scanner', logo: <MyProReadyHubLogo showText={false} size="sm" />, onClick: onLaunchReadyHub, href: '/readyhub' },
    { name: 'MyPro Claim Assist', desc: 'Home & auto claim helper', logo: <MyProClaimsAssistLogo showText={false} size="sm" theme="tile" />, onClick: onLaunchClaimAssist, href: '/claimassist' },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-200 text-slate-700 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
              <BookOpen className="h-3.5 w-3.5 text-[#468CDC]" />
              <span>Resource Center</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Guides to help you <span className="text-[#468CDC]">prepare</span> and <span className="text-[#7A7464]">recover</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Practical guides for disaster preparedness and insurance claims, plus quick links to every MyPro product.
            </p>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {GUIDE_GROUPS.map(({ icon: Icon, title, guides }) => (
            <div key={title}>
              <div className="flex items-center space-x-3 mb-5">
                <div className="h-10 w-10 rounded-xl bg-[#468CDC]/10 text-[#2F6DB5] flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {guides.map((g) => {
                  const card = (
                    <>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-bold text-slate-900">{g.title}</h3>
                        {g.href ? (
                          <ArrowUpRight className="h-4 w-4 text-[#2F6DB5] flex-shrink-0" />
                        ) : (
                          <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded flex-shrink-0">Coming soon</span>
                        )}
                      </div>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{g.body}</p>
                    </>
                  );
                  return g.href ? (
                    <a key={g.title} href={g.href} className="block bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-[#468CDC] transition-colors">{card}</a>
                  ) : (
                    <div key={g.title} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">{card}</div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Product links */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-6">Explore our products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {productLinks.map((p) => (
              <a
                key={p.name}
                href={p.href}
                onClick={(e) => { e.preventDefault(); p.onClick(); }}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-[#468CDC] hover:bg-blue-50/30 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  {p.logo}
                  <div>
                    <div className="text-sm font-bold text-slate-900">{p.name}</div>
                    <div className="text-xs text-slate-500">{p.desc}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#2F6DB5]" />
              </a>
            ))}
          </div>
          <a href="/brand" className="mt-4 inline-flex items-center space-x-2 text-sm font-semibold text-[#2F6DB5] hover:underline">
            <Palette className="h-4 w-4" />
            <span>Logos and brand assets</span>
          </a>
        </div>
      </section>

      {/* FAQ + support */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">Frequently asked questions</h2>
            <div className="border-t border-slate-200">
              {FAQS.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
            </div>
          </div>
          <div className="rounded-2xl bg-slate-900 text-white p-6 h-fit">
            <LifeBuoy className="h-6 w-6 text-[#468CDC]" />
            <h3 className="mt-3 text-lg font-bold">Need help?</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">Our support desk can answer questions about any MyPro product.</p>
            <p className="mt-4 text-sm font-semibold">(833) 369-7762 <span className="font-normal text-slate-400">toll-free</span></p>
            <a href="mailto:jruland@myproproducts.com" className="mt-4 inline-flex items-center space-x-2 px-5 py-2.5 bg-[#2F6DB5] hover:bg-[#245A96] rounded-xl text-sm font-bold transition-colors">
              <Mail className="h-4 w-4" />
              <span>Email Support</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
