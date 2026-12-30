import { useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowLeft, ArrowRight, CalendarDays, CalendarCheck2, CheckCircle2, ClipboardList, Users, CheckSquare, Camera,
  BarChart3, Upload, SlidersHorizontal, Building2, Smartphone, Store, MessagesSquare, Sparkles, Lock, Loader2,
  Rocket, RefreshCw, Target, Layers, Home, MapPin, Settings, Search, Bell, ScanLine,
} from 'lucide-react';
import MyProCRMLogo, { MyProCRMMark } from './MyProCRMLogo';
import { submitCrmSignup } from './crmSignup';

// MyPro CRM product page (/crm): coming soon, launching early 2027. Feature list
// follows the MyPro-CRM app repo; Jeff asked to show every feature planned for
// launch and the plan tiers, with no prices yet (2026-12-08).

const TRADES = [
  'Water mitigation', 'Restoration', 'Roofing', 'Contents', 'Mold', 'Fire', 'Storm', 'Reconstruction',
  'Property services', 'General contractors',
];

const FEATURES = [
  {
    icon: ClipboardList,
    title: 'Projects & Pipelines',
    body: 'Every job is a project that moves through your own pipeline, from first call to sold, in progress and complete. Required fields and stage history keep everyone honest.',
  },
  {
    icon: Target,
    title: 'Lead Tracking & Sources',
    body: 'Every lead is a project in a lead stage, tagged with where it came from, so you can see which referral partners and marketing bring in the work.',
  },
  {
    icon: Layers,
    title: 'Project Types Built for Your Trade',
    body: 'Start with Water Mitigation, Fire, Mold, Storm, Roofing, Contents, Reconstruction and General Repair, each with its own numbering, color and pipeline.',
  },
  {
    icon: Users,
    title: 'Contacts, Companies & Properties',
    body: 'Homeowners, adjusters, carriers, property managers and the properties you work on, all linked to the projects they belong to.',
  },
  {
    icon: CheckSquare,
    title: 'Tasks, Notes & Timeline',
    body: 'Assign tasks with due dates, write notes and @mention teammates, and see every call, change and file on one project timeline.',
  },
  {
    icon: Camera,
    title: 'Photos & Files',
    body: 'Keep job photos, estimates, contracts and documents on the project, so the office and the field see the same thing.',
  },
  {
    icon: CalendarDays,
    title: 'Calendar & Scheduling',
    body: 'Book inspections, drying checks and installs on a shared team calendar, and sync each person\'s appointments to Google or Outlook.',
  },
  {
    icon: BarChart3,
    title: 'Reports & Dashboards',
    body: 'New leads, sold revenue, pipeline value, jobs past their deadline and lead sources at a glance, by period or by location.',
  },
  {
    icon: Upload,
    title: 'Import Center',
    body: 'Moving from another CRM or a spreadsheet? Bring in your contacts, projects and notes with a guided import that matches your columns for you.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Custom Fields, Tags & Roles',
    body: 'Add the fields your company tracks, tag records your way, and decide exactly what owners, office staff, estimators and techs can see and do.',
  },
  {
    icon: Building2,
    title: 'Multi-Location Companies',
    body: 'Run a parent company with several locations or franchises, share templates and a directory, and roll reports up across every location.',
  },
  {
    icon: Smartphone,
    title: 'Works on Any Device',
    body: 'Use it in the browser at the office and install it on your phone in the field, with a mobile layout made for one-handed use.',
  },
  {
    icon: Store,
    title: 'Connected to MyPro Market',
    body: 'Connect your CRM to MyPro Market so your projects and Market jobs stay in step, without typing anything twice.',
  },
  {
    icon: MessagesSquare,
    title: 'Customer & Team Communication',
    body: 'Keep conversations with customers, adjusters and your crew together on the project, so nothing lives only in someone\'s phone.',
  },
  {
    icon: Sparkles,
    title: 'AI Assistance',
    body: 'Built-in AI help to summarize projects, draft updates and surface the jobs that need attention next.',
  },
];

// Plan tiers from the MyPro-CRM app (billing.plans). Prices are announced at launch.
const PLANS = [
  {
    name: 'Starter',
    who: 'For a small crew getting organized',
    includes: 'Includes 3 users',
    features: ['Projects and pipelines', 'Contacts, companies and properties', 'Tasks, calendar and photos', 'Import from your old CRM'],
  },
  {
    name: 'Professional',
    who: 'For growing contractors with an office team',
    includes: 'Includes 10 users',
    features: ['Everything in Starter', 'Custom fields and roles', 'Reports and dashboards', 'MyPro Scan', 'Push to MyPro Market'],
    featured: true,
  },
  {
    name: 'Multi-location',
    who: 'For parent companies and franchises',
    includes: 'Includes 25 users and 2 locations',
    features: ['Everything in Professional', 'Parent company with locations', 'Shared templates and directory', 'Roll-up reports across locations'],
  },
];

const TEAM_SIZES = ['Just me', '2–5', '6–15', '16–50', '51+'];

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-slate-800">{label}</span>
      {hint && <span className="block text-xs text-slate-500 mt-0.5">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2F73C2] focus:ring-2 focus:ring-[#2F73C2]/20';

function EarlyAccessForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [trades, setTrades] = useState<string[]>([]);
  const [teamSize, setTeamSize] = useState('');
  const [tools, setTools] = useState('');
  const [challenge, setChallenge] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  const toggleTrade = (t: string) => setTrades((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    if (!company.trim()) return setError('Please enter your company name.');
    setStatus('sending');
    try {
      await submitCrmSignup({
        full_name: name.trim(),
        email: email.trim().toLowerCase(),
        company_name: company.trim(),
        phone: phone.trim() || null,
        trades,
        team_size: teamSize || null,
        current_tools: tools.trim() || null,
        biggest_challenge: challenge.trim() || null,
      });
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div className="rounded-2xl bg-white p-8 sm:p-10 text-center shadow-xl">
        <div className="mx-auto h-14 w-14 rounded-full bg-[#98C44E]/15 flex items-center justify-center">
          <CheckCircle2 className="h-8 w-8 text-[#557D1B]" />
        </div>
        <h3 className="mt-5 text-2xl font-extrabold text-slate-900">You're on the list, {name.trim().split(' ')[0]}.</h3>
        <p className="mt-2 text-slate-600 max-w-md mx-auto">
          We'll email {email.trim()} when early access to MyPro CRM opens. Thanks for telling us about your business, it shapes what we build first.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 sm:p-8 shadow-xl space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name">
          <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Jane Smith" required />
        </Field>
        <Field label="Work email">
          <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="jane@yourcompany.com" required />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company name">
          <input className={inputCls} value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" placeholder="Smith Restoration" required />
        </Field>
        <Field label="Phone" hint="(optional)">
          <input className={inputCls} type="tel" value={phone} onChange={(e) => setPhone(e.target.value.slice(0, 40))} autoComplete="tel" placeholder="(555) 555-0123" />
        </Field>
      </div>

      <fieldset>
        <legend className="block text-sm font-semibold text-slate-800">What work does your company do?</legend>
        <span className="block text-xs text-slate-500 mt-0.5">Pick all that apply.</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {TRADES.map((t) => {
            const on = trades.includes(t);
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleTrade(t)}
                aria-pressed={on}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  on ? 'border-[#2F73C2] bg-[#2F73C2] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#2F73C2]/50'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="block text-sm font-semibold text-slate-800">How many people on your team?</legend>
        <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 gap-2">
          {TEAM_SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setTeamSize(teamSize === s ? '' : s)}
              aria-pressed={teamSize === s}
              className={`rounded-lg border px-2 py-2 text-sm font-semibold transition-colors ${
                teamSize === s ? 'border-[#2F73C2] bg-[#2F73C2] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#2F73C2]/50'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <Field label="What do you use today to run your jobs?" hint="Another CRM, spreadsheets, a whiteboard… (optional)">
        <input className={inputCls} value={tools} onChange={(e) => setTools(e.target.value)} maxLength={2000} />
      </Field>
      <Field label="What's the biggest headache in running your projects?" hint="(optional)">
        <textarea className={`${inputCls} min-h-24`} value={challenge} onChange={(e) => setChallenge(e.target.value)} maxLength={5000} />
      </Field>

      {error && <p className="text-sm font-medium text-red-600" role="alert">{error}</p>}
      {status === 'error' && (
        <p className="text-sm font-medium text-red-600" role="alert">
          Sorry, we couldn't save your sign-up just now. Please try again, or email{' '}
          <a className="underline" href="mailto:jruland@myproproducts.com?subject=MyPro%20CRM%20early%20access">jruland@myproproducts.com</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold text-white transition-colors disabled:opacity-70 bg-[#2F73C2] hover:bg-[#265C9B]"
      >
        {status === 'sending' ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        {status === 'sending' ? 'Saving…' : 'Join the early access list'}
      </button>
      <p className="flex items-start gap-2 text-xs text-slate-500">
        <Lock className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
        We'll only use your information to contact you about MyPro CRM and to improve the product. We never sell your data.
      </p>
    </form>
  );
}

// A static mockup of the CRM dashboard for the hero, modeled on the app's Dashboard page.
function DashboardMockup() {
  const kpis = [
    { label: 'New leads', value: '24', detail: '+6 vs last month' },
    { label: 'Sold', value: '$186.4k', detail: '11 projects' },
    { label: 'Pipeline', value: '$412.9k', detail: '38 open' },
    { label: 'Past deadline', value: '3', detail: 'Needs attention', warn: true },
  ];
  const stages = [
    { name: 'Lead', count: 12, color: '#8DB8E8' },
    { name: 'Inspection', count: 8, color: '#468CDC' },
    { name: 'Sold', count: 6, color: '#98C44E' },
    { name: 'In progress', count: 9, color: '#2F73C2' },
    { name: 'Completed', count: 14, color: '#557D1B' },
  ];
  const max = Math.max(...stages.map((s) => s.count));
  const agenda = [
    { time: '9:00', title: 'Moisture check', job: 'WTR-1042 · Rivera', type: 'bg-[#468CDC]' },
    { time: '11:30', title: 'Roof inspection', job: 'ROF-2217 · Oak Bay HOA', type: 'bg-[#265C9B]' },
    { time: '2:00', title: 'Contents pack-out', job: 'CNT-0388 · Patel', type: 'bg-[#8DB8E8]' },
  ];
  const nav = [Home, ClipboardList, CalendarDays, CheckSquare, Users, MapPin, BarChart3];

  return (
    <div className="relative rounded-2xl bg-white shadow-2xl ring-1 ring-black/5 overflow-hidden text-slate-900" aria-hidden="true">
      {/* Window bar */}
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-[10px] text-slate-400 ring-1 ring-slate-200">crm.myproproducts.com</span>
      </div>
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden sm:flex w-12 flex-col items-center gap-3 border-r border-slate-100 py-3">
          <MyProCRMMark className="h-6 w-auto" />
          {nav.map((Icon, i) => (
            <span key={i} className={`flex h-7 w-7 items-center justify-center rounded-lg ${i === 0 ? 'bg-[#2F73C2]/10 text-[#2F73C2]' : 'text-slate-400'}`}>
              <Icon className="h-4 w-4" />
            </span>
          ))}
          <span className="mt-auto text-slate-400"><Settings className="h-4 w-4" /></span>
        </div>
        {/* Main */}
        <div className="flex-1 min-w-0 p-3 sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Dashboard</div>
              <div className="text-sm sm:text-base font-extrabold">Good morning, Dana</div>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Search className="h-4 w-4" />
              <Bell className="h-4 w-4" />
              <span className="h-6 w-6 rounded-full bg-[#98C44E] text-[10px] font-bold text-white flex items-center justify-center">DR</span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2">
            {kpis.map((k) => (
              <div key={k.label} className="rounded-xl border border-slate-100 bg-slate-50/60 p-2.5">
                <div className="text-[10px] font-medium text-slate-500">{k.label}</div>
                <div className={`text-base sm:text-lg font-extrabold tabular-nums ${k.warn ? 'text-red-600' : ''}`}>{k.value}</div>
                <div className={`text-[9px] ${k.warn ? 'text-red-500' : 'text-slate-400'}`}>{k.detail}</div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-[1.1fr_1fr]">
            <div className="rounded-xl border border-slate-100 p-2.5">
              <div className="text-[11px] font-bold">Projects by stage</div>
              <div className="mt-2 space-y-1.5">
                {stages.map((s) => (
                  <div key={s.name} className="flex items-center gap-2 text-[10px]">
                    <span className="w-16 shrink-0 text-slate-500">{s.name}</span>
                    <span className="h-2 rounded-full" style={{ width: `${(s.count / max) * 100}%`, background: s.color }} />
                    <span className="tabular-nums font-semibold text-slate-600">{s.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-slate-100 p-2.5">
              <div className="flex items-center justify-between">
                <div className="text-[11px] font-bold">Today</div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#98C44E]/15 px-1.5 py-0.5 text-[9px] font-semibold text-[#557D1B]">
                  <RefreshCw className="h-2.5 w-2.5" /> Synced
                </span>
              </div>
              <ul className="mt-2 space-y-1.5">
                {agenda.map((a) => (
                  <li key={a.time} className="flex items-start gap-2">
                    <span className={`mt-0.5 h-6 w-1 shrink-0 rounded-full ${a.type}`} />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold truncate">{a.time} · {a.title}</div>
                      <div className="text-[9px] text-slate-400 truncate">{a.job}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MyProCRMWebsite({ onBackToCorporate }: { onBackToCorporate: () => void }) {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const navLink = 'hover:text-[#2F73C2]';

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="MyPro CRM home">
            <MyProCRMLogo size="md" />
          </button>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <button onClick={() => go('features')} className={navLink}>Features</button>
            <button onClick={() => go('calendar-sync')} className={navLink}>Calendar Sync</button>
            <button onClick={() => go('scan')} className={navLink}>MyPro Scan</button>
            <button onClick={() => go('plans')} className={navLink}>Plans</button>
            <button onClick={() => go('early-access')} className={navLink}>Early Access</button>
            <button onClick={onBackToCorporate} className={`inline-flex items-center gap-1 ${navLink}`}><ArrowLeft className="h-4 w-4" /> MyPro Products</button>
          </nav>
          <button onClick={() => go('early-access')} className="rounded-lg bg-[#2F73C2] hover:bg-[#265C9B] px-4 py-2 text-sm font-bold text-white">
            Get early access
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2F73C2] via-[#265C9B] to-[#12304F] text-white">
        <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid gap-14 lg:grid-cols-[1fr_1.1fr] items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C5E39A] ring-1 ring-white/20">
              <Rocket className="h-3.5 w-3.5" /> Coming early 2027 · Early access open
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              The CRM Built for <span className="text-[#98C44E]">Restoration &amp; Roofing Pros</span>
            </h1>
            <p className="mt-6 text-lg text-white/85 max-w-xl leading-relaxed">
              MyPro CRM runs every project from the first call to the final invoice. Track leads through your pipeline, schedule your crews, keep photos and notes on the job, and see how the business is doing, in one place built for mitigation, restoration, roofing and contents contractors.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => go('early-access')} className="inline-flex items-center gap-2 rounded-xl bg-[#98C44E] hover:bg-[#AED36C] px-6 py-3.5 text-base font-bold text-[#12304F] transition-colors">
                Join the early access list <ArrowRight className="h-5 w-5" />
              </button>
              <button onClick={() => go('features')} className="rounded-xl px-6 py-3.5 text-base font-bold text-white ring-1 ring-white/40 hover:bg-white/10 transition-colors">
                See the features
              </button>
            </div>
            <p className="mt-5 text-sm text-white/70">Launching early 2027, from the team behind MyPro Market and built to work hand in hand with it.</p>
          </div>

          {/* Art: dashboard mockup with MyPro Market's contractor Mason */}
          <div className="relative mx-auto w-full max-w-xl pb-6 lg:pb-0">
            <div className="absolute -inset-6 rounded-[2rem] bg-[#8DB8E8]/20 blur-2xl" aria-hidden="true" />
            <div className="relative sm:ml-16 lg:ml-20">
              <DashboardMockup />
            </div>
            <img
              src="/mypro-market-mason-robot.webp" width={996} height={1100} loading="eager"
              alt="Mason, a friendly robot contractor in a white hard hat and tool belt, holding a phone with the MyPro symbol"
              className="relative mx-auto -mt-10 w-[150px] sm:absolute sm:mt-0 sm:-left-6 sm:-bottom-10 sm:w-[170px] lg:-left-14 lg:w-[200px] h-auto"
              style={{ filter: 'drop-shadow(0 24px 36px rgba(11,20,38,0.35))' }}
            />
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-b border-slate-100 bg-slate-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center gap-4">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F73C2] shrink-0">Built for</div>
          <div className="flex flex-wrap gap-2">
            {TRADES.map((t) => (
              <span key={t} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F73C2]">Features</div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">Everything your office and crews need, on every project</h2>
            <p className="mt-4 text-slate-600 text-lg">
              In MyPro CRM the record is a project, the way you already think about your work. Leads, schedules, people, photos and money all hang off it.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#468CDC] to-[#265C9B] text-white">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar sync */}
      <section id="calendar-sync" className="scroll-mt-20 py-20 sm:py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F73C2]">Calendar sync</div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Your jobs, in the calendar <span className="text-[#2F73C2]">you already use</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              Each team member can connect their Google Calendar or Microsoft Outlook. When an appointment is booked, moved or canceled in MyPro CRM, it's added, moved or removed in their calendar automatically.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Works with Google Calendar and Microsoft Outlook',
                'Each person connects their own calendar',
                'Only your CRM appointments are added, changed or removed. Your other events are left alone',
                'Disconnect any time from your profile',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#557D1B]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-500">
              How we handle calendar data is in our <a href="/privacy/" className="font-semibold text-[#2F73C2] hover:underline">Privacy Policy</a>.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2F73C2]/10 text-[#2F73C2]"><CalendarCheck2 className="h-5 w-5" /></span>
              <div>
                <div className="text-sm font-extrabold">Roof inspection · ROF-2217</div>
                <div className="text-xs text-slate-500">Thu 11:30 AM – 12:30 PM · Oak Bay HOA</div>
              </div>
            </div>
            <div className="mt-5 space-y-2.5">
              {[
                { name: 'Google Calendar', who: 'dana@smithrestoration.com' },
                { name: 'Microsoft Outlook', who: 'marcus@smithrestoration.com' },
              ].map((c) => (
                <div key={c.name} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-slate-200">
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{c.name}</div>
                    <div className="text-xs text-slate-500">{c.who}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#98C44E]/15 px-2 py-0.5 text-xs font-semibold text-[#557D1B]">
                    <RefreshCw className="h-3 w-3" /> Synced
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MyPro Scan (iPhone app: mobile/scan in the MyPro-CRM repo) */}
      <section id="scan" className="scroll-mt-20 py-20 sm:py-24 bg-gradient-to-br from-[#12304F] to-[#265C9B] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#C5E39A]">MyPro Scan · iPhone and iPad app</div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Walk the room. <span className="text-[#98C44E]">Get the floor plan.</span>
            </h2>
            <p className="mt-4 text-lg text-white/80 leading-relaxed">
              MyPro Scan uses the LiDAR sensor in your iPhone or iPad to measure a room as you walk it, then saves the floor plan straight to your project in MyPro CRM.
            </p>
            <ul className="mt-6 space-y-3 text-white/90">
              {[
                'Walls, doors, windows and ceiling height, measured in one pass',
                'Floor area, wall area and perimeter worked out for you',
                'Use the plan for drying maps, scopes and materials lists',
                'No LiDAR? Draw rooms by hand in MyPro CRM instead',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#98C44E]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-white/70">
              Coming to the App Store. Included with the Professional and Multi-location plans. Scanning needs an iPhone 12 Pro or later Pro model, or an iPad Pro with LiDAR, on iOS 17 or later.{' '}
              <a href="/scan/privacy/" className="font-semibold text-[#C5E39A] hover:underline">Privacy</a> ·{' '}
              <a href="/scan/support/" className="font-semibold text-[#C5E39A] hover:underline">Support</a>
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-xl">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2F73C2]/10 text-[#2F73C2]"><ScanLine className="h-5 w-5" /></span>
              <div>
                <div className="text-sm font-extrabold">Living room · Main floor</div>
                <div className="text-xs text-slate-500">Example of a scanned room</div>
              </div>
            </div>
            <svg viewBox="0 0 360 260" className="mt-5 w-full" role="img" aria-label="Example floor plan of an 18 by 12 foot room with a door and two windows">
              <rect x="40" y="36" width="288" height="192" fill="#EAF2FB" stroke="#12304F" strokeWidth="6" />
              <path d="M90 36h64M214 36h64" stroke="#8DB8E8" strokeWidth="6" />
              <path d="M236 228h44" stroke="#fff" strokeWidth="8" />
              <path d="M236 228v-44a44 44 0 0 1 44 44" fill="none" stroke="#468CDC" strokeWidth="2" />
              <g fill="#334155" fontSize="13" fontWeight="600" textAnchor="middle">
                <text x="184" y="22">18′ 0″</text>
                <text x="22" y="136" transform="rotate(-90 22 136)">12′ 0″</text>
                <text x="184" y="138" fontSize="18" fontWeight="800" fill="#12304F">216 SF</text>
              </g>
            </svg>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[['Floor', '216 SF'], ['Perimeter', '60′ 0″'], ['Ceiling', '8′ 0″']].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-slate-50 px-2 py-3 ring-1 ring-slate-200">
                  <div className="text-xs text-slate-500">{k}</div>
                  <div className="text-sm font-extrabold">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="scroll-mt-20 py-20 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#2F73C2]">Plans</div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">A plan for every size of company</h2>
            <p className="mt-4 text-slate-600 text-lg">
              Pick the plan that fits your team today and add users or locations as you grow. Pricing will be announced at launch.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.name} className={`flex flex-col rounded-2xl p-6 ${p.featured ? 'bg-gradient-to-br from-[#2F73C2] to-[#12304F] text-white shadow-xl' : 'bg-slate-50 ring-1 ring-slate-200'}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-extrabold">{p.name}</h3>
                </div>
                <p className={`mt-1 text-sm ${p.featured ? 'text-white/80' : 'text-slate-600'}`}>{p.who}</p>
                <p className={`mt-4 text-sm font-semibold ${p.featured ? 'text-[#C5E39A]' : 'text-[#2F73C2]'}`}>{p.includes}</p>
                <ul className="mt-4 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 flex-shrink-0 ${p.featured ? 'text-[#98C44E]' : 'text-[#557D1B]'}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => go('early-access')}
                  className={`mt-6 w-full rounded-xl px-4 py-3 text-sm font-bold transition-colors ${p.featured ? 'bg-[#98C44E] text-[#12304F] hover:bg-[#AED36C]' : 'bg-white text-[#2F73C2] ring-1 ring-[#2F73C2]/40 hover:bg-[#2F73C2]/5'}`}
                >
                  Get early access
                </button>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">Paying by check or invoice? We'll set up your account for you.</p>
        </div>
      </section>

      {/* Early access */}
      <section id="early-access" className="scroll-mt-20 py-20 sm:py-24 bg-gradient-to-br from-[#12304F] to-[#265C9B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-[1fr_1.25fr] items-start">
          <div className="text-white">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#C5E39A]">Early access</div>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">Be first to run your business on MyPro CRM</h2>
            <p className="mt-4 text-white/80 text-lg leading-relaxed">
              MyPro CRM launches in early 2027. Join the list and tell us how you run your jobs today. Your answers shape what we build first.
            </p>
            <ul className="mt-8 space-y-3 text-white/90">
              {['Early access before public launch', 'A say in the features we build next', 'A direct line to the product team'].map((t) => (
                <li key={t} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-[#98C44E]" /> {t}</li>
              ))}
            </ul>
          </div>
          <EarlyAccessForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1F35] text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <MyProCRMLogo size="sm" theme="dark" />
          <p className="text-center">
            &copy; {new Date().getFullYear()} MyPro CRM, a MyPro Products company · <a href="mailto:jruland@myproproducts.com" className="text-[#8DB8E8] hover:underline">jruland@myproproducts.com</a>
          </p>
          <div className="flex items-center gap-5">
            <a href="/privacy/" className="hover:text-white">Privacy</a>
            <a href="/terms/" className="hover:text-white">Terms</a>
            <button onClick={onBackToCorporate} className="hover:text-white">Return to MyPro Products</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
