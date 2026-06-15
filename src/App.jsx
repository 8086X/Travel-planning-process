import { useEffect, useMemo, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  CalendarRange,
  Compass,
  CreditCard,
  Globe2,
  MapPinned,
  Plane,
  ReceiptText,
  Search,
  ShieldCheck,
  Sparkles,
  Ticket,
  TrainFront,
  Trash2,
  Wallet,
  Waves,
  ArrowUpDown,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  UtensilsCrossed,
  Route,
  Copy,
  Shield,
  Building2,
  SunMedium,
  MoonStar,
} from 'lucide-react';

const tabs = [
  { id: 'dashboard', label: 'Dashboard & Profile', icon: ShieldCheck },
  { id: 'explore', label: 'Explore & AI Generator', icon: Compass },
  { id: 'itinerary', label: 'Itinerary Planner', icon: CalendarRange },
  { id: 'budget', label: 'Budget Tracker', icon: Wallet },
  { id: 'prep', label: 'Preparation Hub', icon: ReceiptText },
];

const travelTendencies = ['Relaxation', 'Culture', 'Foodie', 'Adventure'];
const budgetLevels = ['Economy', 'Moderate', 'Luxury'];
const transportModes = ['Flight', 'Train', 'Public Transit'];

const recommendations = [
  { city: 'Kyoto', vibe: 'Cultural calm', tag: 'Top Rated', accent: 'from-indigo-500/30 to-cyan-400/10', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80' },
  { city: 'Lisbon', vibe: 'Sunlit food trails', tag: 'Seasonal Best', accent: 'from-emerald-500/30 to-lime-400/10', image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=900&q=80' },
  { city: 'Reykjavik', vibe: 'Aurora + adventure', tag: 'New Pick', accent: 'from-rose-500/30 to-orange-400/10', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80' },
];

const dailyPlan = {
  Day1: [
    { time: 'Morning', title: 'Tea House Walk', detail: 'Start with a slow stroll and hidden alleys.', transport: 'Walk 8 min' },
    { time: 'Afternoon', title: 'Food Market Lunch', detail: 'Try seasonal street bites and local pastries.', transport: 'Bus 15 min' },
    { time: 'Evening', title: 'Golden Hour Viewpoint', detail: 'Sunset rooftop and soft city lights.', transport: 'Train 10 min' },
  ],
  Day2: [
    { time: 'Morning', title: 'Museum & Gallery', detail: 'Curated exhibitions and design-focused halls.', transport: 'Walk 6 min' },
    { time: 'Afternoon', title: 'Coastal Café', detail: 'Fresh seafood and a relaxed waterfront break.', transport: 'Bus 12 min' },
    { time: 'Evening', title: 'Live Music Venue', detail: 'A vibrant local performance to finish the day.', transport: 'Walk 7 min' },
  ],
  Day3: [
    { time: 'Morning', title: 'Day Trip Market', detail: 'Pick up artisan gifts and local produce.', transport: 'Train 18 min' },
    { time: 'Afternoon', title: 'Scenic Picnic', detail: 'Relax in a park with panoramic city views.', transport: 'Walk 9 min' },
    { time: 'Evening', title: 'Farewell Dinner', detail: 'Signature tasting menu in a rooftop lounge.', transport: 'Bus 14 min' },
  ],
};

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tendency, setTendency] = useState('Culture');
  const [budget, setBudget] = useState('Moderate');
  const [transport, setTransport] = useState('Train');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [day, setDay] = useState('Day1');
  const [items, setItems] = useState(dailyPlan);
  const [copied, setCopied] = useState(false);
  const [checklist, setChecklist] = useState([
    'Passport and visa copies ready',
    'Flight confirmations saved offline',
    'Hotel reservation confirmed',
    'Pack layers and rain shell',
  ]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const aiVibe = useMemo(() => {
    const base = `${tendency.toLowerCase()} • ${budget.toLowerCase()} • ${transport.toLowerCase()}`;
    if (tendency === 'Adventure') return `Fast-paced, outdoor-first itinerary with ${transport.toLowerCase()} links.`;
    if (tendency === 'Foodie') return `Gastronomy-led route, market stops, and relaxed pacing for a ${budget.toLowerCase()} trip.`;
    if (tendency === 'Relaxation') return `Calm, scenic, and restorative recommendations with easy ${transport.toLowerCase()} transfers.`;
    return `Culture-rich and immersive city flow tuned for a ${budget.toLowerCase()} explorer.`;
  }, [tendency, budget, transport]);

  const totalBudget = 2400;
  const currentCost = 2680;
  const overBudget = currentCost > totalBudget;
  const progress = Math.min((currentCost / totalBudget) * 100, 100);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  const addItem = () => {
    const next = {
      ...items,
      [day]: [
        ...items[day],
        { time: 'New Slot', title: 'Custom stop', detail: 'Add a personal moment to your plan.', transport: 'Walk 5 min' },
      ],
    };
    setItems(next);
  };

  const removeItem = (index) => {
    const next = { ...items, [day]: items[day].filter((_, i) => i !== index) };
    setItems(next);
  };

  const moveItem = (index, direction) => {
    const current = [...items[day]];
    const target = index + direction;
    if (target < 0 || target >= current.length) return;
    [current[index], current[target]] = [current[target], current[index]];
    setItems({ ...items, [day]: current });
  };

  const shareItinerary = async () => {
    try {
      await navigator.clipboard.writeText('https://example.com/travel-itinerary/secret-link');
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  const toggleChecklist = (index) => {
    setChecklist((prev) => prev.map((item, i) => i === index ? `${item} ✓` : item));
  };

  const completedCount = checklist.filter((item) => item.endsWith('✓')).length;
  const checklistProgress = Math.round((completedCount / checklist.length) * 100);

  return (
    <main className="min-h-screen text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 py-6 lg:px-6">
        <aside className="hidden w-72 shrink-0 rounded-3xl border border-white/10 bg-zinc-900/80 p-5 shadow-2xl shadow-black/30 backdrop-blur xl:flex xl:flex-col">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 p-3 text-white shadow-lg"><MapPinned size={18} /></div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">RouteFlow</p>
              <h2 className="text-xl font-semibold text-white">Travel Planner</h2>
            </div>
          </div>
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${active ? 'border-indigo-400/60 bg-indigo-500/12 text-white shadow-lg shadow-indigo-500/10' : 'border-white/5 bg-white/4 text-zinc-300 hover:border-white/10 hover:bg-white/6'}`}>
                  <Icon size={16} />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
          <div className="mt-auto rounded-3xl border border-emerald-400/20 bg-emerald-500/8 p-4 text-sm text-emerald-100">
            <p className="text-xs uppercase tracking-[0.3em] text-emerald-200">Trip vibe</p>
            <p className="mt-2 font-semibold">{aiVibe}</p>
          </div>
        </aside>

        <section className="flex-1 rounded-3xl border border-white/10 bg-zinc-950/70 p-4 shadow-2xl shadow-black/30 backdrop-blur lg:p-6">
          <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-white/8 bg-white/6 p-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">Senior Frontend Engineer • UI/UX Design</p>
              <h1 className="mt-2 text-3xl font-semibold text-white lg:text-4xl">Travel Itinerary Planner</h1>
              <p className="mt-2 max-w-2xl text-zinc-300">A polished SPA for planning trips, exploring destinations, tracking budgets, and turning ideas into an actionable itinerary.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-2xl border border-white/10 bg-white/6 px-4 py-2 text-sm text-zinc-100">Today</button>
              <button className="rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20">+ New Trip</button>
            </div>
          </header>

          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <section className="rounded-3xl border border-white/8 bg-white/6 p-5 shadow-lg shadow-black/15">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">Travel Profile</p>
                    <h2 className="text-xl font-semibold text-white">Shape your ideal trip</h2>
                  </div>
                  <BadgeCheck className="text-emerald-300" />
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  <article className="rounded-2xl border border-white/8 bg-zinc-900/70 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Travel Tendency</p>
                    <div className="mt-3 flex flex-wrap gap-2">{travelTendencies.map((item) => <button key={item} onClick={() => setTendency(item)} className={`rounded-full border px-3 py-1.5 text-sm transition ${tendency === item ? 'border-indigo-400 bg-indigo-500/14 text-indigo-100' : 'border-white/8 bg-white/4 text-zinc-200 hover:border-indigo-400/60'}`}>{item}</button>)}</div>
                  </article>
                  <article className="rounded-2xl border border-white/8 bg-zinc-900/70 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Daily Budget</p>
                    <div className="mt-3 flex flex-wrap gap-2">{budgetLevels.map((item) => <button key={item} onClick={() => setBudget(item)} className={`rounded-full border px-3 py-1.5 text-sm transition ${budget === item ? 'border-emerald-400 bg-emerald-500/12 text-emerald-100' : 'border-white/8 bg-white/4 text-zinc-200 hover:border-emerald-400/60'}`}>{item}</button>)}</div>
                  </article>
                  <article className="rounded-2xl border border-white/8 bg-zinc-900/70 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Preferred Transport</p>
                    <div className="mt-3 flex flex-wrap gap-2">{transportModes.map((item) => <button key={item} onClick={() => setTransport(item)} className={`rounded-full border px-3 py-1.5 text-sm transition ${transport === item ? 'border-cyan-400 bg-cyan-500/12 text-cyan-100' : 'border-white/8 bg-white/4 text-zinc-200 hover:border-cyan-400/60'}`}>{item}</button>)}</div>
                  </article>
                </div>
              </section>

              <section className="rounded-3xl border border-white/8 bg-white/6 p-5 shadow-lg shadow-black/15">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">Explore & AI Generator</p>
                    <h2 className="text-xl font-semibold text-white">Find the next unforgettable city</h2>
                    <p className="mt-1 text-zinc-300">Generate a recommendation set that adapts to your profile.</p>
                  </div>
                  <button onClick={handleGenerate} className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20"> <Sparkles size={16}/> Generate AI Itinerary</button>
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_180px_180px]">
                  <label className="rounded-2xl border border-white/8 bg-zinc-900/80 p-3 text-sm text-zinc-200"><span className="mb-2 block text-xs uppercase tracking-[0.3em] text-zinc-400">Destination</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Where do you want to go?" className="w-full bg-transparent outline-none placeholder:text-zinc-500" /></label>
                  <label className="rounded-2xl border border-white/8 bg-zinc-900/80 p-3 text-sm text-zinc-200"><span className="mb-2 block text-xs uppercase tracking-[0.3em] text-zinc-400">Duration</span><select className="w-full bg-transparent outline-none"><option>3 Days</option><option>5 Days</option><option>7 Days</option></select></label>
                  <label className="rounded-2xl border border-white/8 bg-zinc-900/80 p-3 text-sm text-zinc-200"><span className="mb-2 block text-xs uppercase tracking-[0.3em] text-zinc-400">Theme</span><select className="w-full bg-transparent outline-none"><option>Relaxed</option><option>Foodie</option><option>Culture</option></select></label>
                </div>
                {loading ? <div className="mt-5 grid gap-4 md:grid-cols-3">{[...Array(3)].map((_, i) => <div key={i} className="h-40 animate-pulse rounded-3xl bg-white/8" />)}</div> : <div className="mt-5 grid gap-4 md:grid-cols-3">{recommendations.map((item) => <article key={item.city} className="overflow-hidden rounded-3xl border border-white/8 bg-zinc-900/80 shadow-lg shadow-black/20"><img src={item.image} alt={item.city} className="h-32 w-full object-cover" /><div className="p-4"><div className="flex items-center justify-between"><span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[11px] uppercase tracking-[0.25em] text-emerald-100">{item.tag}</span><Sparkles size={14} className="text-indigo-200" /></div><h3 className="mt-3 text-lg font-semibold text-white">{item.city}</h3><p className="mt-1 text-sm text-zinc-300">{item.vibe}</p><div className="mt-3 flex flex-wrap gap-2 text-xs text-zinc-200"><span className="rounded-full bg-white/6 px-2 py-1">Scenic routes</span><span className="rounded-full bg-white/6 px-2 py-1">Local gems</span></div></div></article>)}</div>}
              </section>

              <section className="rounded-3xl border border-white/8 bg-white/6 p-5 shadow-lg shadow-black/15">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">Itinerary Planner</p>
                    <h2 className="text-xl font-semibold text-white">Daily timeline editor</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    {Object.keys(items).map((label) => <button key={label} onClick={() => setDay(label)} className={`rounded-full px-3 py-1.5 text-sm transition ${day === label ? 'bg-indigo-500/14 text-indigo-100 border border-indigo-400/50' : 'bg-white/4 text-zinc-200 border border-white/8'}`}>{label}</button>)}
                    <button onClick={addItem} className="rounded-full bg-emerald-500/12 px-3 py-1.5 text-sm text-emerald-100 border border-emerald-400/30">+ Add stop</button>
                    <button onClick={shareItinerary} className="rounded-full bg-cyan-500/12 px-3 py-1.5 text-sm text-cyan-100 border border-cyan-400/30">Share</button>
                  </div>
                </div>
                <div className="mt-4 rounded-3xl border border-white/8 bg-zinc-900/80 p-4">
                  <div className="space-y-4">{items[day].map((item, i) => <article key={`${day}-${i}`} className="flex gap-4 rounded-2xl border border-white/8 bg-white/4 p-4"><div className="flex flex-col items-center text-xs text-zinc-400"><Clock3 size={14} className="text-indigo-200" /><span className="mt-1">{item.time}</span></div><div className="flex-1"><h3 className="text-sm font-semibold text-white">{item.title}</h3><p className="text-sm text-zinc-300">{item.detail}</p><p className="mt-2 text-xs uppercase tracking-[0.25em] text-cyan-100">{item.transport}</p></div><div className="flex items-center gap-2"><button onClick={() => moveItem(i,-1)} className="rounded-xl border border-white/8 bg-white/4 p-2"><ArrowUpDown size={14} /></button><button onClick={() => removeItem(i)} className="rounded-xl border border-rose-400/20 bg-rose-500/8 p-2 text-rose-100"><Trash2 size={14} /></button></div></article>)}</div>
                  {copied && <div className="mt-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-100">Link copied to clipboard!</div>}
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <section className="rounded-3xl border border-white/8 bg-white/6 p-5 shadow-lg shadow-black/15">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">Smart Routing</p>
                    <h2 className="text-xl font-semibold text-white">Route preview</h2>
                  </div>
                  <Route className="text-cyan-200" />
                </div>
                <div className="mt-4 rounded-3xl border border-white/8 bg-gradient-to-br from-zinc-900 via-zinc-950 to-indigo-950/40 p-4">
                  <svg viewBox="0 0 320 180" className="h-36 w-full rounded-2xl bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_20%)]">
                    <path d="M40 130 C90 70, 150 70, 210 100 S290 150, 290 70" stroke="rgba(129,140,248,0.9)" strokeWidth="4" fill="none" strokeDasharray="6 8" />
                    <circle cx="40" cy="130" r="6" fill="#a78bfa" />
                    <circle cx="210" cy="100" r="7" fill="#2dd4bf" />
                    <circle cx="290" cy="70" r="6" fill="#f472b6" />
                  </svg>
                  <div className="mt-4 space-y-3">
                    {['Bus 15 mins • optimized route', 'Walk 5 mins • scenic shortcut', 'Train 10 mins • low transfer'].map((label) => <article key={label} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/4 p-3 text-sm text-zinc-100"><span>{label}</span><button className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/8 px-3 py-1 text-cyan-100"><Ticket size={14}/> Book Ticket</button></article>)}
                  </div>
                </div>
              </section>

              <section className="rounded-3xl border border-white/8 bg-white/6 p-5 shadow-lg shadow-black/15">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">Budget Tracker</p>
                    <h2 className="text-xl font-semibold text-white">Current trip cost</h2>
                  </div>
                  <Wallet className="text-emerald-200" />
                </div>
                <div className={`mt-4 rounded-3xl border p-4 ${overBudget ? 'border-rose-400/30 bg-rose-500/8' : 'border-white/8 bg-zinc-900/80'}`}>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Total budget</p>
                      <p className="text-3xl font-semibold text-white">${totalBudget}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Estimated</p>
                      <p className="text-3xl font-semibold text-white">${currentCost}</p>
                    </div>
                  </div>
                  <div className="mt-4 h-3 rounded-full bg-white/8 overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-500 ${overBudget ? 'animate-pulse bg-rose-500' : 'bg-gradient-to-r from-emerald-400 to-cyan-400'}`} style={{ width: `${progress}%` }} />
                  </div>
                  <div className="mt-4 grid gap-3 text-sm text-zinc-200">
                    {[['Accommodation', 980], ['Food', 420], ['Transport', 310], ['Attractions', 970]].map(([name, amount]) => <div key={name} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/4 p-3"><span>{name}</span><strong>${amount}</strong></div>)}
                  </div>
                  {overBudget && <div className="mt-4 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-3 text-sm text-rose-100">⚠️ Budget Limit Exceeded!</div>}
                </div>
              </section>

              <section className="rounded-3xl border border-white/8 bg-white/6 p-5 shadow-lg shadow-black/15">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">Preparation Hub</p>
                    <h2 className="text-xl font-semibold text-white">Checklist & alerts</h2>
                  </div>
                  <Bell className="text-rose-200" />
                </div>
                <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-1">
                  <article className="rounded-3xl border border-white/8 bg-zinc-900/80 p-4">
                    <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-white">Pre-trip checklist</h3><span className="text-xs text-zinc-300">{checklistProgress}% done</span></div>
                    <div className="mt-3 h-2 rounded-full bg-white/6"><div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" style={{ width: `${checklistProgress}%` }} /></div>
                    <div className="mt-4 space-y-2">{checklist.map((item, index) => <label key={item} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/8 bg-white/4 p-3 text-sm text-zinc-100"><input type="checkbox" checked={item.endsWith('✓')} onChange={() => toggleChecklist(index)} className="h-4 w-4 rounded border-white/20 bg-transparent accent-emerald-400" /><span className={item.endsWith('✓') ? 'line-through text-zinc-400' : ''}>{item.replace(' ✓','')}</span></label>)}</div>
                  </article>
                  <article className="rounded-3xl border border-white/8 bg-zinc-900/80 p-4">
                    <h3 className="text-sm font-semibold text-white">Live notification feed</h3>
                    <div className="mt-3 space-y-3 text-sm text-zinc-200">{['Flight departure in 24 hours', 'Hotel reservation confirmed', 'Weather alert: light rain forecast'].map((msg) => <div key={msg} className="rounded-2xl border border-white/8 bg-white/4 p-3">{msg}</div>)}</div>
                  </article>
                </div>
              </section>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
