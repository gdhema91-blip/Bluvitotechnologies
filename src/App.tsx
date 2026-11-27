import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Group } from 'three'
import {
  Activity, Blocks, Bot, Box, BriefcaseBusiness, Building2, Check, ChevronDown,
  Cloud, Code2, Cpu, Database, GraduationCap, HeartPulse, Hotel, Layers3,
  Menu, MonitorSmartphone, PackageSearch, Palette, PanelsTopLeft, Quote,
  Rocket, Search, Send, ShoppingBag, Sparkles as SparklesIcon, Store, Users,
  X, Zap,
} from 'lucide-react'

const nav = ['Home', 'About', 'Services', 'Solutions', 'Industries', 'Portfolio', 'Contact']

const services = [
  [PanelsTopLeft, 'Website Development', 'Fast, secure, SEO-ready websites engineered to turn attention into action.'],
  [ShoppingBag, 'E-commerce Development', 'Scalable storefronts with catalogues, payments and thoughtful shopping journeys.'],
  [Code2, 'Custom Software', 'Purpose-built applications shaped around the way your business actually works.'],
  [BriefcaseBusiness, 'Billing Software', 'Clear invoicing, tax workflows, payment tracking and business reporting.'],
  [PackageSearch, 'Inventory Management', 'Real-time stock visibility, supplier tracking and smarter sales monitoring.'],
  [GraduationCap, 'School Management', 'Connected records, attendance, fees, examinations and administration.'],
  [MonitorSmartphone, 'UI/UX Design', 'Useful, polished digital experiences that feel effortless from the first click.'],
  [Palette, 'Branding & Identity', 'Distinctive visual systems that make your business clear and memorable.'],
  [Search, 'Digital Marketing', 'Search, content, social and campaign strategy focused on sustainable growth.'],
  [Activity, 'Website Care', 'Updates, backups, security and performance support that keeps you moving.'],
]

const solutions = [
  ['Retail billing', 'Faster checkout, taxes and payment tracking.', ['Invoices', 'Tax reports', 'Multi-user']],
  ['Inventory control', 'One clear view of products, suppliers and sales.', ['Live stock', 'Alerts', 'Reports']],
  ['School management', 'Daily administration in one connected workspace.', ['Attendance', 'Fees', 'Exams']],
  ['E-commerce platform', 'A flexible foundation for modern digital retail.', ['Catalogue', 'Payments', 'Orders']],
  ['CRM', 'Turn conversations into visible, manageable opportunities.', ['Leads', 'Pipeline', 'Follow-ups']],
  ['Employee management', 'Simplify people operations without losing the human view.', ['Profiles', 'Leave', 'Payroll-ready']],
  ['Analytics dashboard', 'Make important performance signals easier to act on.', ['KPIs', 'Trends', 'Exports']],
  ['Booking system', 'Give customers a simple path from intent to appointment.', ['Slots', 'Reminders', 'Payments']],
  ['Custom ERP', 'Connect business-critical workflows with a tailored system.', ['Modules', 'Roles', 'Integrations']],
  ['AI automation', 'Reduce repetitive work with practical assisted workflows.', ['Chat', 'Routing', 'Knowledge']],
]

const process = [
  ['Discovery & consultation', 'We learn the business, goals, challenges and people behind the requirement.'],
  ['Requirement analysis', 'We shape the scope, functionality and technical needs into a clear brief.'],
  ['Planning & UI/UX', 'Structure, journeys and visual direction become an experience you can evaluate.'],
  ['Development', 'The solution is built with modern, maintainable technology.'],
  ['Testing & quality', 'Performance, usability, functionality and reliability are carefully reviewed.'],
  ['Deployment & support', 'We launch thoughtfully and agree the right path for ongoing support.'],
]

const faqs = [
  ['What services does Bluvito Technologies provide?', 'Bluvito provides website and e-commerce development, custom software, business systems, UI/UX and brand design, digital marketing, and ongoing website care.'],
  ['Do you develop customized software?', 'Yes. We can design software around your workflows, users and reporting needs after a requirements consultation.'],
  ['Can you build e-commerce websites?', 'Yes. Projects can include product catalogues, payments, order management and responsive shopping experiences.'],
  ['Do you provide billing and inventory software?', 'Yes. Billing and inventory systems can be configured or developed around your operational needs.'],
  ['Can you develop school management systems?', 'Yes. Typical modules can cover student records, attendance, fees, examinations and administration.'],
  ['Do you offer website maintenance?', 'Yes. Maintenance can include content updates, backups, security reviews and performance monitoring based on the chosen support plan.'],
  ['How long does a website or software project take?', 'Timelines vary with scope, integrations, content readiness and feedback cycles. A realistic schedule is shared after discovery.'],
  ['Do you provide digital marketing services?', 'Yes. Bluvito can support SEO, social, content and paid campaigns aligned to your goals.'],
  ['Can I request a project consultation?', 'Absolutely. Share a short overview through the enquiry form and the team can explore the right direction with you.'],
  ['Do you provide support after project delivery?', 'Post-launch support can be included as a defined support or maintenance engagement.'],
]

function Logo({ light = false }: { light?: boolean }) {
  return <a href="#home" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Bluvito home">
    <span className="brand-glyph">B</span><span><strong>Bluvito</strong><small>TECHNOLOGIES</small></span>
  </a>
}

function Scene() {
  const group = useRef<Group>(null)
  useFrame(({ pointer, clock }) => {
    if (!group.current) return
    group.current.rotation.y += (pointer.x * .28 - group.current.rotation.y) * .035
    group.current.rotation.x += (-pointer.y * .18 - group.current.rotation.x) * .035
    group.current.position.y = Math.sin(clock.elapsedTime * .7) * .12
  })
  return <>
    <ambientLight intensity={.75}/><pointLight position={[4, 3, 4]} intensity={32} color="#08b9f2"/>
    <pointLight position={[-3, -2, 2]} intensity={22} color="#0755c8"/>
    <Sparkles count={70} scale={8} size={2} speed={.35} color="#7de3ff"/>
    <group ref={group} rotation={[.15, -.25, .08]}>
      <Float speed={1.5} rotationIntensity={.2} floatIntensity={.45}>
        <mesh><torusKnotGeometry args={[1.22, .31, 180, 24, 2, 3]}/><MeshTransmissionMaterial thickness={.8} roughness={.08} transmission={.92} chromaticAberration={.08} color="#087ce5"/></mesh>
        <mesh scale={.63}><icosahedronGeometry args={[1, 3]}/><meshStandardMaterial color="#0755c8" metalness={.55} roughness={.18}/></mesh>
      </Float>
      {Array.from({length: 10}).map((_, i) => <mesh key={i} position={[Math.sin(i*1.8)*2.25, Math.cos(i*1.3)*1.7, Math.sin(i)*.7]} scale={.08 + (i%3)*.035}><boxGeometry/><meshStandardMaterial color={i%2 ? '#08b9f2' : '#fff'} emissive="#0755c8" emissiveIntensity={3}/></mesh>)}
    </group><Environment preset="city"/>
  </>
}

function SectionHead({ eyebrow, title, copy, light=false }: { eyebrow: string, title: string, copy?: string, light?: boolean }) {
  return <div className={`section-head ${light ? 'light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}

function App() {
  const [menu, setMenu] = useState(false)
  const [activeFaq, setActiveFaq] = useState(0)
  const [filter, setFilter] = useState('All')
  const [sent, setSent] = useState(false)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, .15], [0, reduce ? 0 : 120])
  useEffect(() => { document.body.classList.toggle('menu-open', menu) }, [menu])
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); if ((e.currentTarget as HTMLFormElement).checkValidity()) { setSent(true); e.currentTarget.reset() } }
  const projects = [
    ['Fashion storefront', 'E-commerce', 'A refined shopping experience concept for a contemporary fashion label.'],
    ['Retail operations', 'Software', 'A concept dashboard for billing, stock and daily retail visibility.'],
    ['School workspace', 'Software', 'An accessible administration concept connecting everyday school workflows.'],
    ['Inventory intelligence', 'Software', 'A reporting concept that turns changing stock into clear decisions.'],
    ['Corporate platform', 'Website Development', 'A confident digital presence concept for a growing B2B company.'],
    ['Growth campaign', 'Digital Marketing', 'An integrated campaign concept spanning search, social and content.'],
    ['Identity system', 'Branding', 'A flexible brand identity concept designed for recognisable consistency.'],
  ]
  const filtered = filter === 'All' ? projects : projects.filter(p => p[1] === filter)
  return <div className="app">
    <motion.div className="progress" style={{scaleX: scrollYProgress}}/>
    <header className="nav"><Logo light/><nav aria-label="Primary navigation">{nav.map(n => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</nav><a className="button button-small" href="#contact">Let’s talk</a><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></header>
    {menu && <motion.div className="mobile-nav" initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}}>{nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={()=>setMenu(false)}>{n}</a>)}</motion.div>}

    <main>
      <section id="home" className="hero dark-grid">
        <motion.div className="hero-copy" style={{y:heroY}}><span className="eyebrow">Innovation · Technology · Digital excellence</span><h1>Transforming ideas into <em>powerful</em> digital solutions.</h1><p>At Bluvito Technologies, we combine technology, creativity and innovation to build intelligent digital experiences and scalable solutions that help businesses grow.</p><div className="actions"><a className="button" href="#contact">Start your project</a><a className="text-link" href="#services">Explore our services</a></div></motion.div>
        <div className="hero-scene" aria-label="Interactive blue technology sculpture"><Canvas dpr={[1,1.6]} camera={{position:[0,0,5],fov:48}} gl={{antialias:true,alpha:true}}><Scene/></Canvas><span className="scene-note">Move to explore</span></div>
        <div className="hero-proof"><span>Innovative solutions</span><span>Business-focused technology</span><span>Scalable digital experiences</span></div><a href="#about" className="scroll">Scroll to discover<span/></a>
      </section>

      <section id="about" className="section about">
        <div className="about-copy"><SectionHead eyebrow="The Bluvito approach" title="Technology that moves your business forward."/><p className="lead">We believe technology should simplify challenges, unlock opportunities and create meaningful growth.</p><p>Creativity, technical expertise and strategic thinking come together in solutions designed around real business needs—not a one-size-fits-all template.</p><a className="text-link dark" href="#process">Discover Bluvito</a></div>
        <div className="network-card"><div className="network-core"><Cpu/><span>Ideas into systems</span></div>{[Cloud,Database,Layers3,Blocks].map((Icon,i)=><motion.div key={i} className={`float-card card-${i+1}`} animate={reduce?{}:{y:[0,-10,0]}} transition={{duration:3+i*.4,repeat:Infinity}}><Icon/></motion.div>)}</div>
        <div className="feature-strip">{['Customized solutions','End-to-end technology services','Modern & scalable development','Reliable technical support'].map((x,i)=><div key={x}><small>0{i+1}</small><h3>{x}</h3></div>)}</div>
      </section>

      <section id="services" className="section services"><SectionHead eyebrow="What we do" title="Everything your business needs to go digital." copy="From innovative websites to intelligent software systems, we provide technology solutions that support your business at every stage."/><div className="service-grid">{services.map(([Icon,title,desc],i)=><motion.article className="service-card" key={title as string} whileHover={reduce?{}:{y:-8,rotateX:2}}><div className="icon"><Icon/></div><small>{String(i+1).padStart(2,'0')}</small><h3>{title as string}</h3><p>{desc as string}</p><a href="#contact">Learn more</a></motion.article>)}</div></section>

      <section id="solutions" className="section solutions dark-grid"><SectionHead light eyebrow="Business systems" title="Smart software. Smarter business." copy="A modular view of what we can design around your operations. Solutions are scoped and built to your requirements."/><div className="solution-layout"><div className="dashboard"><div className="dash-top"><span>Business pulse</span><span className="live">Concept dashboard</span></div><div className="metric-row"><div><small>Revenue trend</small><strong>+18.4%</strong></div><div><small>Active orders</small><strong>248</strong></div><div><small>Stock health</small><strong>92%</strong></div></div><div className="chart">{[38,56,45,72,65,86,74,92,80,96].map((h,i)=><i key={i} style={{height:`${h}%`}}/> )}</div><div className="dash-bottom"><div><span/><span/><span/></div><div className="ring"><b>74</b></div></div></div><div className="solution-list">{solutions.map(([title,desc,features],i)=><details key={title as string} open={i===0}><summary><span>{String(i+1).padStart(2,'0')}</span>{title as string}<ChevronDown/></summary><p>{desc as string}</p><div className="chips">{(features as string[]).map(f=><span key={f}>{f}</span>)}</div><a href="#contact">Request a demo</a></details>)}</div></div></section>

      <section className="section why"><SectionHead eyebrow="Why Bluvito" title="A partnership built for progress."/><div className="why-wrap"><div className="why-statement"><SparklesIcon/><h3>Clear thinking.<br/>Careful craft.<br/>Technology that fits.</h3><p>Every engagement begins with the business problem, then earns its way toward the right solution.</p></div><div className="check-grid">{['Customized to the business','Modern, scalable technology','Transparent communication','User-friendly experiences','Quality-focused development','Secure development practices','Business-oriented approach','Reliable technical support','Practical solution design','End-to-end digital services'].map(x=><div key={x}><Check/>{x}</div>)}</div></div></section>

      <section id="process" className="section process"><SectionHead eyebrow="How we work" title="From vision to reality."/><div className="timeline">{process.map(([title,desc],i)=><motion.article key={title} initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.4}}><span>{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{desc}</p></div></motion.article>)}</div></section>

      <section className="section tech"><SectionHead eyebrow="Our toolkit" title="Powered by modern technologies." copy="We choose technology for fit, maintainability and the people who will use it."/><div className="orbit"><div className="orbit-core"><Zap/><span>Build<br/>better</span></div>{['HTML','CSS','JavaScript','TypeScript','React','Angular','Bootstrap','Node.js','MongoDB','Firebase','REST APIs','Cloud','Git','AI tools'].map((x,i)=><motion.span key={x} style={{'--i':i} as React.CSSProperties} animate={reduce?{}:{y:[0,-5,0]}} transition={{delay:i*.08,duration:2.4,repeat:Infinity}}>{x}</motion.span>)}</div></section>

      <section id="portfolio" className="section portfolio"><SectionHead eyebrow="Concept studio" title="Turning ideas into digital experiences." copy="The previews below demonstrate possible directions and are not presented as completed client work."/><div className="filters">{['All','Website Development','Software','E-commerce','Branding','Digital Marketing'].map(x=><button className={filter===x?'active':''} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div><motion.div layout className="projects">{filtered.map((p,i)=><motion.article layout key={p[0]} className={`project project-${i%4}`}><div className="project-visual"><span>Concept preview</span><div className="mock-ui"><i/><i/><i/></div></div><small>{p[1]}</small><h3>{p[0]}</h3><p>{p[2]}</p><a href="#contact">Discuss a similar project</a></motion.article>)}</motion.div></section>

      <section id="industries" className="section industries"><SectionHead eyebrow="Industries" title="Technology for every industry."/><div className="industry-grid">{[[Store,'Retail & e-commerce'],[GraduationCap,'Education'],[ShoppingBag,'Fashion'],[HeartPulse,'Healthcare'],[Hotel,'Hospitality'],[Building2,'Real estate'],[BriefcaseBusiness,'Professional services'],[Rocket,'Startups'],[Users,'Small & medium businesses']].map(([Icon,t])=><div key={t as string}><Icon/><span>{t as string}</span></div>)}</div></section>

      <section className="cta dark-grid"><div><span className="eyebrow">Your next chapter</span><h2>Have an idea? Let’s build something extraordinary.</h2><p>Your next big idea deserves the right technology partner. Let’s create a digital solution that makes a difference.</p><div className="actions"><a className="button" href="#contact">Start your project</a><a className="text-link" href="#contact">Talk to our team</a></div></div><div className="cta-orb"><div/><span/><i/></div></section>

      <section className="section testimonials"><Quote/><SectionHead eyebrow="Relationships through technology" title="What clients say should be earned, not invented." copy="Verified customer stories will appear here once they are provided and approved for publication."/><div className="placeholder">Testimonials intentionally unpublished</div></section>

      <section className="section faq"><SectionHead eyebrow="FAQ" title="Frequently asked questions."/><div className="faq-list">{faqs.map(([q,a],i)=><div className={activeFaq===i?'open':''} key={q}><button onClick={()=>setActiveFaq(activeFaq===i?-1:i)} aria-expanded={activeFaq===i}><span>{q}</span><ChevronDown/></button>{activeFaq===i&&<motion.p initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}}>{a}</motion.p>}</div>)}</div></section>

      <section id="contact" className="section contact"><div className="contact-copy"><SectionHead eyebrow="Start a conversation" title="Let’s make your next move count." copy="Tell us about your business or project. We’ll help you explore the right technology direction."/><div className="contact-lines"><p><small>Email</small><span>Available on request</span></p><p><small>Phone</small><span>Available on request</span></p><p><small>Office</small><span>Address to be confirmed</span></p><p><small>Hours</small><span>Business hours to be confirmed</span></p></div></div><form onSubmit={submit}><div className="field-pair"><label>Full name<input required name="name" autoComplete="name"/></label><label>Email address<input required type="email" name="email" autoComplete="email"/></label></div><div className="field-pair"><label>Phone number<input required name="phone" autoComplete="tel"/></label><label>Company name<input name="company" autoComplete="organization"/></label></div><div className="field-pair"><label>Service required<select required defaultValue=""><option value="" disabled>Select a service</option>{services.slice(0,8).map(x=><option key={x[1] as string}>{x[1] as string}</option>)}</select></label><label>Project budget <small>optional</small><select defaultValue=""><option value="">Prefer to discuss</option><option>Under ₹50,000</option><option>₹50,000–₹2,00,000</option><option>₹2,00,000+</option></select></label></div><label>Project description<textarea required rows={5} placeholder="What are you looking to build or improve?"/></label><button className="button" type="submit">Submit enquiry <Send/></button>{sent&&<p className="form-success" role="status"><Check/> Thank you—your enquiry passed validation. Connect a verified Bluvito inbox to enable delivery.</p>}</form></section>
    </main>
    <footer><div className="footer-main"><Logo light/><p>Intelligent digital experiences and scalable technology designed around real business needs.</p><div><strong>Explore</strong>{nav.slice(1).map(x=><a href={`#${x.toLowerCase()}`} key={x}>{x}</a>)}</div><div><strong>Core services</strong>{services.slice(0,5).map(x=><a href="#services" key={x[1] as string}>{x[1] as string}</a>)}</div><div><strong>Connect</strong><a href="#contact">Start a project</a><a href="#contact">Request a demo</a><a href="#contact">Contact details</a></div></div><div className="footer-base"><span>© 2026 Bluvito Technologies Private Limited. All rights reserved.</span><span><a href="#">Privacy policy</a><a href="#">Terms & conditions</a></span></div></footer>
  </div>
}

export default App
