import { Handshake, ShieldCheck, Wrench, Building2, Plug, ArrowRight, CheckCircle2, Mail, Sparkles } from 'lucide-react';

// Partners page (/partners), linked from the main navigation.
// Starter content: the partner types and benefits describe how the MyPro
// products fit together. The "Our Partners" grid is a placeholder until
// real partner names and logos are added to FEATURED_PARTNERS below.

const PARTNER_EMAIL = 'jruland@myproproducts.com';
const PARTNER_MAILTO = `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent('MyPro Products partnership inquiry')}`;

const PARTNER_TYPES = [
  {
    icon: ShieldCheck,
    title: 'Insurance Carriers & Agencies',
    body: 'Give policyholders tools to prepare before a disaster and document a claim after one, and dispatch vetted contractors through MyPro Market.',
    products: ['MyPro Market', 'MyPro Ready Hub', 'MyPro Claim Assist'],
  },
  {
    icon: Wrench,
    title: 'Contractors & Restoration Pros',
    body: 'Join the vetted MyPro Market network and receive pre-scoped repair and restoration jobs in your service area.',
    products: ['MyPro Market'],
  },
  {
    icon: Building2,
    title: 'Property Managers',
    body: 'Help residents prepare for storms and keep maintenance and repair work moving with insured, background-checked pros.',
    products: ['MyPro Market', 'MyPro Ready Hub'],
  },
  {
    icon: Plug,
    title: 'Technology & Community Partners',
    body: 'Integrate with the MyPro platform, or bring disaster preparedness and claim guidance to your members, customers or community.',
    products: ['MyPro Ready Hub', 'MyPro Claim Assist'],
  },
];

const BENEFITS = [
  'Co-branded onboarding and launch support',
  'Early access to new MyPro products and features',
  'A dedicated partner contact at MyPro Products',
  'Shared brand assets and marketing materials',
];

// Add real partners here, for example { name: 'Acme Insurance', logo: '/partners/acme.svg' }.
const FEATURED_PARTNERS: { name: string; logo?: string; url?: string }[] = [];

export default function PartnersPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center space-x-2 bg-slate-50 border border-slate-200 text-slate-700 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
              <Handshake className="h-3.5 w-3.5 text-[#468CDC]" />
              <span>Partner Program</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Grow with the <span className="text-[#468CDC]">MyPro Partner</span> Network
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              We work with carriers, contractors, property managers and technology partners to help people prepare for
              disasters, repair faster and recover fully after a loss.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-2">
              <a
                href={PARTNER_MAILTO}
                className="w-full sm:w-auto px-7 py-3.5 bg-[#468CDC] hover:bg-[#3b7cbd] text-white font-bold rounded-xl transition-all shadow-lg shadow-slate-200 flex items-center justify-center space-x-2"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#partner-types"
                className="w-full sm:w-auto px-7 py-3.5 border border-slate-300 hover:border-slate-400 text-slate-700 font-bold rounded-xl transition-colors flex items-center justify-center"
              >
                Ways to Partner
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Partner types */}
      <section id="partner-types" className="py-16 md:py-20 bg-slate-50 border-y border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Ways to partner with us</h2>
            <p className="mt-3 text-slate-600">Each partnership is built around the MyPro products that fit your customers best.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PARTNER_TYPES.map(({ icon: Icon, title, body, products }) => (
              <div key={title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="h-11 w-11 rounded-xl bg-[#468CDC]/10 text-[#2F6DB5] flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {products.map((p) => (
                    <span key={p} className="text-[11px] font-semibold text-[#2F6DB5] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured partners */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Our partners</h2>
            <p className="mt-3 text-slate-600">The organizations working alongside MyPro Products.</p>
          </div>
          {FEATURED_PARTNERS.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {FEATURED_PARTNERS.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="h-24 rounded-xl border border-slate-200 flex items-center justify-center p-4 hover:border-[#468CDC] transition-colors"
                >
                  {p.logo ? <img src={p.logo} alt={p.name} className="max-h-12 max-w-full object-contain" /> : <span className="font-bold text-slate-700">{p.name}</span>}
                </a>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 p-8 text-center">
              <Sparkles className="h-6 w-6 text-[#BCB6A5] mx-auto" />
              <p className="mt-3 font-semibold text-slate-800">Partner announcements coming soon</p>
              <p className="mt-1 text-sm text-slate-500">
                Interested in being one of our first partners?{' '}
                <a href={PARTNER_MAILTO} className="text-[#2F6DB5] font-semibold hover:underline">Get in touch</a>.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Benefits + CTA */}
      <section className="pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">What partners get</h2>
              <ul className="mt-5 space-y-3">
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-start space-x-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-[#468CDC] flex-shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:text-right space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed md:max-w-sm md:ml-auto">
                Tell us about your organization and how you would like to work together. We will follow up to set up a call.
              </p>
              <a
                href={PARTNER_MAILTO}
                className="inline-flex items-center justify-center space-x-2 w-full sm:w-auto px-7 py-3.5 bg-[#468CDC] hover:bg-[#3b7cbd] text-white font-bold rounded-xl transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Partnerships</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
