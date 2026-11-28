import { useState } from 'react'
import { Workflow, Globe, Code2, Bot, Plug, Gauge, Mail, Link2, MapPin, Linkedin, Copy, Check, Menu, X, Loader2, ArrowRight, UserPlus, Zap, Database, CheckCircle2 } from 'lucide-react'

const LINKEDIN_URL = 'https://www.linkedin.com/in/ranto-ai-2aba58452/' // TODO: replace with your real LinkedIn page
const NAV = [['Services', '#services'], ['Process', '#process'], ['Solutions', '#solutions'], ['Why Ranto AI', '#why'], ['Contact', '#contact']]
const SERVICES = [
  [Workflow, 'AI & Workflow Automation', 'Automating repetitive tasks, lead routing, and daily business operations.'],
  [Globe, 'Website Development', 'Fast, responsive, mobile-first business and agency websites.'],
  [Code2, 'Custom Web & App Development', 'Tailored full-stack web platforms, dashboards, and digital tools.'],
  [Bot, 'AI Agents & Chatbots', '24/7 customer support assistants and document-trained AI bots.'],
  [Plug, 'API & Tool Integrations', 'Connecting CRMs, email, forms, and payment tools seamlessly.'],
  [Gauge, 'SEO & Speed Optimization', 'Technical SEO, Core Web Vitals optimization, and Google search ranking.'],
]
const STEPS = [['Discovery & Requirement Audit', 'We map your workflows, goals and bottlenecks before writing a line of code.'], ['Clean UI/UX Design', 'Clear, conversion-focused interfaces reviewed with you before the build.'], ['Fast Frontend & AI Build', 'Lightweight code and automations built, tested and connected to your tools.'], ['Launch, SEO & Support', 'Go live with technical SEO in place, then ongoing support as you grow.']]
const PROJECTS = [
  { cat: 'AI Automation', title: 'Lead-to-CRM Automation', problem: 'Enquiries sat in inboxes for hours before anyone followed up.', stack: ['Webhooks', 'CRM API', 'Email'], result: 'Leads routed and answered in under 1 minute.' },
  { cat: 'Websites', title: 'Service Business Website', problem: 'A slow, outdated site that was not generating enquiries.', stack: ['React', 'Tailwind', 'SEO'], result: 'Mobile-first rebuild with a 90+ Lighthouse target.' },
  { cat: 'Custom Apps', title: 'Operations Dashboard', problem: 'Teams tracked orders across scattered spreadsheets.', stack: ['React', 'REST APIs', 'Auth'], result: 'One live dashboard replacing manual reporting.' },
]
const METRICS = [['10x', 'Faster Business Operations'], ['24/7', 'Autonomous AI Workflows'], ['100%', 'Custom-Built Solutions'], ['Global', 'Remote Project Delivery']]
const go = (e, id) => { e.preventDefault(); document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }) }

const Logo = ({ light }) => (
  <a href="#top" onClick={(e) => go(e, '#top')} className="flex items-center gap-2.5" aria-label="Ranto AI home">
    <img src="/logo-icon.png" alt="Ranto AI circuit-node R logo" width="40" height="34" className="h-9 w-auto" />
    <span className={`font-head text-xl font-extrabold tracking-wide ${light ? 'text-white' : 'text-ink'}`}>RANTO <span className="text-brand">AI</span></span>
  </a>
)
const Heading = ({ tag, title, sub }) => (
  <div className="max-w-2xl mb-12">
    <p className="font-mono text-xs font-medium text-brand uppercase tracking-widest mb-3">{tag}</p>
    <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">{title}</h2>
    {sub && <p className="mt-4 text-lg">{sub}</p>}
  </div>
)

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-line">
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between" aria-label="Main">
        <Logo />
        <ul className="hidden lg:flex gap-8 text-sm font-medium">
          {NAV.map(([l, h]) => <li key={h}><a href={h} onClick={(e) => go(e, h)} className="text-ink hover:text-brand transition-colors">{l}</a></li>)}
        </ul>
        <a href="#contact" onClick={(e) => go(e, '#contact')} className="hidden lg:inline-flex bg-brand hover:bg-brand-hover text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors">Get Free Quote</a>
        <button className="lg:hidden text-ink" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <ul className="lg:hidden border-t border-line bg-white px-5 py-3">
          {[...NAV, ['Get Free Quote', '#contact']].map(([l, h]) => <li key={l}><a href={h} onClick={(e) => { go(e, h); setOpen(false) }} className="block py-3 text-ink font-medium">{l}</a></li>)}
        </ul>
      )}
    </header>
  )
}

function Pipeline() {
  const Node = ({ Icon, title, sub, hl }) => (
    <div className={`flex items-center gap-4 rounded-xl border p-4 ${hl ? 'border-brand bg-brand-tint' : 'border-line bg-white'}`}>
      <span className={`grid place-items-center h-11 w-11 rounded-lg shrink-0 ${hl ? 'bg-brand text-white' : 'bg-ink text-white'}`}><Icon size={20} /></span>
      <div><p className="font-head font-bold text-ink">{title}</p><p className="text-sm">{sub}</p></div>
    </div>
  )
  const Link = () => (<svg className="mx-auto block" width="24" height="36" aria-hidden="true"><line x1="12" y1="0" x2="12" y2="36" stroke="#FF6B00" strokeWidth="2" className="flow" /></svg>)
  return (
    <div className="relative rounded-2xl border border-line bg-white p-6 shadow-xl shadow-slate-200/70" role="img" aria-label="Workflow: Client lead flows through Ranto AI automation into CRM and email sync">
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-xs text-ink">workflow / lead-pipeline</span>
        <span className="flex items-center gap-1.5 text-xs font-medium text-green-600"><span className="h-2 w-2 rounded-full bg-green-500" />Running</span>
      </div>
      <Node Icon={UserPlus} title="Client Lead" sub="Form submission received" />
      <Link />
      <Node Icon={Zap} title="Ranto AI Automation" sub="Qualified, scored and routed" hl />
      <Link />
      <Node Icon={Database} title="CRM & Email Sync" sub="Contact saved, reply sent" />
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      <div className="circuit absolute inset-0" aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto px-5 py-16 lg:py-24 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="inline-block bg-brand-tint text-brand font-mono text-xs font-medium px-3 py-1.5 rounded-full tracking-wider">INTELLIGENCE. AUTOMATION. GROWTH.</span>
          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold leading-[1.1]">AI Automation, Modern Websites & Custom Software Built to Scale Your Business</h1>
          <p className="mt-6 text-lg max-w-xl">Ranto AI helps businesses automate repetitive daily workflows, launch high-converting websites, and build custom applications tailored to real growth.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" onClick={(e) => go(e, '#contact')} className="bg-brand hover:bg-brand-hover text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">Start Your Project</a>
            <a href="#services" onClick={(e) => go(e, '#services')} className="border-2 border-ink text-ink hover:bg-ink hover:text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">View Services</a>
          </div>
        </div>
        <Pipeline />
      </div>
    </section>
  )
}

function Metrics() {
  return (
    <section aria-label="Key metrics" className="bg-soft border-y border-line">
      <dl className="max-w-6xl mx-auto px-5 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {METRICS.map(([n, l]) => (
          <div key={n} className="text-center lg:text-left lg:border-l lg:border-line lg:pl-6 first:border-0 first:pl-0">
            <dt className="font-head text-4xl font-extrabold text-brand order-2">{n}</dt>
            <dd className="mt-1 text-sm font-medium text-ink">{l}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <Heading tag="Our Services" title="Everything you need to automate, launch and grow" sub="From first workflow to full platform, built around how your business actually runs." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(([Icon, t, d]) => (
            <article key={t} className="group rounded-xl border border-line bg-white p-7 hover:border-brand transition-colors">
              <span className="grid place-items-center h-12 w-12 rounded-lg bg-brand-tint text-brand group-hover:bg-brand group-hover:text-white transition-colors"><Icon size={22} /></span>
              <h3 className="mt-5 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="py-20 bg-soft">
      <div className="max-w-6xl mx-auto px-5">
        <Heading tag="How We Work" title="A clear four-step delivery process" />
        <ol className="grid md:grid-cols-4 gap-6 relative">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="relative rounded-xl border border-line bg-white p-6">
              <span className="font-mono text-sm font-medium text-brand">0{i + 1}</span>
              <h3 className="mt-3 font-bold text-lg leading-snug">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Solutions() {
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? PROJECTS : PROJECTS.filter((p) => p.cat === tab)
  return (
    <section id="solutions" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-5">
        <Heading tag="Featured Solutions" title="Solutions built for real business problems" />
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter solutions">
          {['All', 'AI Automation', 'Websites', 'Custom Apps'].map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`px-5 py-2 rounded-full text-sm font-semibold border transition-colors ${tab === t ? 'bg-brand border-brand text-white' : 'border-line text-ink hover:border-brand'}`}>{t}</button>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {list.map((p) => (
            <article key={p.title} className="rounded-xl border border-line p-7 flex flex-col">
              <span className="font-mono text-xs text-brand">{p.cat}</span>
              <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
              <p className="mt-4 text-sm"><strong className="text-ink">Problem: </strong>{p.problem}</p>
              <div className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="bg-soft border border-line text-ink text-xs font-medium px-2.5 py-1 rounded">{s}</span>)}</div>
              <p className="mt-5 pt-5 border-t border-line text-sm font-medium text-ink flex gap-2"><CheckCircle2 size={18} className="text-brand shrink-0 mt-0.5" />{p.result}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Why() {
  const pts = [['Built around you', 'No templates or one-size-fits-all packages. Every build starts from your workflow.'], ['Fast and search-ready', 'Lightweight code, Core Web Vitals and technical SEO from day one.'], ['Direct communication', 'You work with the people building your project, across time zones.']]
  return (
    <section id="why" className="py-20 bg-soft">
      <div className="max-w-6xl mx-auto px-5">
        <Heading tag="Why Ranto AI" title="A small, focused team that ships" />
        <div className="grid md:grid-cols-3 gap-8">
          {pts.map(([t, d]) => <div key={t} className="border-l-2 border-brand pl-5"><h3 className="font-bold text-lg">{t}</h3><p className="mt-2 text-sm leading-relaxed">{d}</p></div>)}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  // ===== Get a free key at https://web3forms.com (enter hr@rantoai.me) and paste it below =====
  const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY'
  const [f, setF] = useState({ name: '', email: '', phone: '', service: '', details: '' })
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const validate = () => {
    const e = {}
    if (f.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid work email.'
    if (!f.service) e.service = 'Choose a service.'
    if (f.details.trim().length < 10) e.details = 'Tell us a little more (10+ characters).'
    setErr(e); return !Object.keys(e).length
  }
  const submit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, subject: 'New Client Inquiry - Ranto AI Website', from_name: 'Ranto AI Website', replyto: f.email, name: f.name, email: f.email, phone: f.phone, service: f.service, message: f.details }),
      })
      const data = await res.json()
      setStatus(data.success ? 'success' : 'error')
    } catch { setStatus('error') }
  }
  const copy = async () => { try { await navigator.clipboard.writeText('hr@rantoai.me'); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {} }
  const input = (k) => `w-full rounded-lg border px-4 py-3 text-ink bg-white focus:border-brand focus:outline-none ${err[k] ? 'border-red-500' : 'border-line'}`
  const Field = ({ k, label, children }) => (
    <div><label htmlFor={k} className="block text-sm font-semibold text-ink mb-1.5">{label}</label>{children}{err[k] && <p className="mt-1 text-sm text-red-600" role="alert">{err[k]}</p>}</div>
  )
  const cards = [
    [Mail, 'Email', <span className="flex items-center gap-3 flex-wrap"><a href="mailto:hr@rantoai.me" className="hover:text-brand">hr@rantoai.me</a><button onClick={copy} className="inline-flex items-center gap-1 text-xs font-semibold border border-line rounded px-2 py-1 text-ink hover:border-brand">{copied ? <><Check size={14} />Copied</> : <><Copy size={14} />Copy</>}</button></span>],
    [Link2, 'Website', <a href="https://www.rantoai.me" className="hover:text-brand">www.rantoai.me</a>],
    [MapPin, 'Work Mode', 'Remote Worldwide & India'],
    [Linkedin, 'LinkedIn', <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Ranto AI company page</a>],
  ]
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <Heading tag="Contact" title="Tell us what you want to automate or build" sub="Send a few details and get a free quote within 24 hours." />
          <ul className="space-y-4">
            {cards.map(([Icon, l, v]) => (
              <li key={l} className="flex items-center gap-4 rounded-xl border border-line p-4">
                <span className="grid place-items-center h-11 w-11 rounded-lg bg-brand-tint text-brand shrink-0"><Icon size={20} /></span>
                <div><p className="text-xs text-slate2">{l}</p><div className="font-semibold text-ink">{v}</div></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3 rounded-2xl border border-line bg-soft p-6 sm:p-8">
          {status === 'success' ? (
            <div className="text-center py-12" role="status">
              <span className="mx-auto grid place-items-center h-16 w-16 rounded-full bg-green-100 text-green-600"><CheckCircle2 size={36} /></span>
              <h3 className="mt-5 text-2xl font-bold text-green-700">Message sent!</h3>
              <p className="mt-2 text-ink">We'll reply from hr@rantoai.me within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field k="name" label="Full Name"><input id="name" className={input('name')} value={f.name} onChange={set('name')} autoComplete="name" /></Field>
                <Field k="email" label="Work Email"><input id="email" type="email" className={input('email')} value={f.email} onChange={set('email')} autoComplete="email" /></Field>
              </div>
              <Field k="phone" label="Phone / WhatsApp (optional)"><input id="phone" type="tel" className={input('phone')} value={f.phone} onChange={set('phone')} autoComplete="tel" /></Field>
              <Field k="service" label="Service Needed">
                <select id="service" className={input('service')} value={f.service} onChange={set('service')}>
                  <option value="">Select a service</option>
                  {['AI & Workflow Automation', 'Website Development', 'Custom Web/Mobile Application', 'AI Chatbot / Agent', 'Other'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field k="details" label="Project Details"><textarea id="details" rows="5" className={input('details')} value={f.details} onChange={set('details')} /></Field>
              {status === 'error' && <p className="text-sm text-red-600" role="alert">Message not sent. Try again, or email us directly at hr@rantoai.me.</p>}
              <div className="flex flex-wrap gap-3">
                <button type="submit" disabled={status === 'sending'} className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover disabled:opacity-70 text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
                  {status === 'sending' ? <><Loader2 size={18} className="animate-spin" />Sending...</> : <>Send Message<ArrowRight size={18} /></>}
                </button>
                <a href="mailto:hr@rantoai.me" className="inline-flex items-center gap-2 border-2 border-ink text-ink font-semibold px-6 py-3 rounded-lg hover:bg-ink hover:text-white transition-colors"><Mail size={18} />Email us directly</a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const q = NAV.slice(0, 4)
  return (
    <footer className="bg-ink text-slate-300">
      <div className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 text-sm font-mono text-brand">Intelligence. Automation. Growth.</p>
          <a href="mailto:hr@rantoai.me" className="mt-3 inline-block text-sm hover:text-white">hr@rantoai.me</a>
        </div>
        <nav aria-label="Quick links"><h4 className="text-white font-bold mb-4">Navigate</h4><ul className="space-y-2 text-sm">{[...q, NAV[4]].map(([l, h]) => <li key={h}><a href={h} onClick={(e) => go(e, h)} className="hover:text-white">{l}</a></li>)}</ul></nav>
        <nav aria-label="Services"><h4 className="text-white font-bold mb-4">Services</h4><ul className="space-y-2 text-sm">{SERVICES.map(([, t]) => <li key={t}><a href="#services" onClick={(e) => go(e, '#services')} className="hover:text-white">{t}</a></li>)}</ul></nav>
      </div>
      <p className="border-t border-white/10 text-center text-xs py-5">© {new Date().getFullYear()} Ranto AI. All rights reserved.</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main><Hero /><Metrics /><Services /><Process /><Solutions /><Why /><Contact /></main>
      <Footer />
    </>
  )
}
