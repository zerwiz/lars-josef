"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  ChevronRight,
  Award,
  Briefcase,
  GraduationCap,
  Shield,
  Trophy,
  Users,
  Monitor,
  Truck,
  PartyPopper,
  Star,
  ExternalLink,
  ArrowRight,
  Zap,
  Target,
  Clock,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════
   ANIMATION HELPERS
   ═══════════════════════════════════════════ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const staggerFast = {
  visible: { transition: { staggerChildren: 0.04 } },
};

/* ─── Animated counter hook ─── */
function useCounter(end: number, duration: number = 2000, startOnView: boolean = true) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const hasStarted = useRef(false);

  useEffect(() => {
    if ((!startOnView || isInView) && !hasStarted.current) {
      hasStarted.current = true;
      let startTime: number | null = null;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * end));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, [end, duration, isInView, startOnView]);

  return { count, ref };
}

/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const contact = {
  name: "Lars-Josef Lindbom",
  title: "Building Services Manager / Site Supervisor",
  location: "Sippola, Kouvola, Finland",
  locationNote: "Highly local to the Koria project",
  phone: "+46 737 325 656",
  email: "josef.lindbom@gmail.com",
  born: 1987,
};

const profileTexts = [
  "I am a hands-on fixer, project coordinator, and technical problem-solver to the core from Sweden. With a diverse background spanning heavy construction site management, technical installations, and coordinating large-scale festivals and events for thousands of attendees, I bring the practical versatility, technical adaptability, and hands-on grit required to ensure site operations and facilities run smoothly.",
  "Living locally in the Kouvola municipality (Sippola), I am uniquely positioned to support DayOne\u2019s new Koria data center from day one. I bring years of experience overseeing complex construction sites involving multiple companies, diverse workforces, and various heavy machinery. I am highly skilled in subcontractor negotiation, scheduling, pricing, and soft services management (earthworks, landscaping, property maintenance, and logistics).",
  "My background as an elite athlete fuels my proactive, solutions-oriented mindset. I work efficiently, thrive in fast-paced environments, and bring an infectious positive attitude that elevates those around me. Furthermore, my deep passion for IT and AI engineering guarantees that I easily master modern facility management software and technical infrastructure. If interested, I would be more than happy to demonstrate the custom AI systems, local AI harnesses, and digital platforms I build and host in my spare time.",
];

interface Job {
  duration?: string;
  role: string;
  company: string;
  city?: string;
  bullets: string[];
}

interface Section {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  color: string;
  borderColor: string;
  hoverBorder: string;
  dotColor: string;
  jobs: Job[];
}

const workSections: Section[] = [
  {
    icon: <Truck className="h-5 w-5" />,
    title: "Facilities, Site Management & Operations",
    subtitle: "Construction, infrastructure & heavy machinery leadership",
    color: "bg-amber-500",
    borderColor: "border-amber-200",
    hoverBorder: "hover:border-amber-400",
    dotColor: "bg-amber-400 group-hover:bg-amber-500",
    jobs: [
      {
        role: "Entrepreneur & Site Manager",
        company: "Lindboms Schakt",
        bullets: [
          "Managed large-scale construction sites, coordinating multiple subcontracting companies, diverse workforces, and various types of heavy machinery.",
          "Handled end-to-end project management for years, including strict time scheduling, project estimations, and pricing.",
          "Oversaw subcontractor procurement, calculated bids, negotiated contracts, and supervised on-site personnel.",
          "Managed vendor relations and ensured all operations complied with environmental and municipal regulations.",
          "Handled logistics and precision transport, including driving car trailers for Toyota Center.",
        ],
      },
      {
        role: "Site Manager & Operator",
        company: "Nässelgrundet",
        city: "Stockholm",
        bullets: [
          "Supervised daily on-site operations, coordinating multiple teams, heavy machinery operations, safety protocols, and subcontractor scheduling.",
          "Performed high-precision excavation and site preparation using wheeled excavators.",
          "Conducted regular risk assessments and safety walkthroughs.",
        ],
      },
      {
        role: "Operator, Maintenance & Electrician",
        company: "Vattenfall",
        bullets: [
          "Responsible for the operation and preventative maintenance of the company\u2019s Volvo truck-mounted skylift (cherry picker).",
          "Combined heavy machinery operation with technical electrical troubleshooting, repairs, and high-safety maintenance tasks.",
        ],
      },
      {
        role: "Site Operator & Installer",
        company: "El-Tel",
        city: "Stockholm",
        bullets: [
          "Constructed and renovated critical fiber optic network infrastructure (similar to data center connectivity).",
          "Coordinated materials logistics, operated heavy utility machinery, and managed roadside safety protocols.",
        ],
      },
      {
        role: "Operator & Site Supervisor",
        company: "Eskilstuna Energi",
        bullets: [
          "Supervised personnel on-site, managed excavation works, and coordinated scheduling for regional energy infrastructure.",
          "Monitored safety compliance and collaborated closely with public utility stakeholders.",
        ],
      },
      {
        duration: "5 Years",
        role: "Subcontracted Operator & Supervisor",
        company: "Gävle Energi",
        city: "via Lindboms Schakt",
        bullets: [
          "Contracted to execute high-stakes power grid maintenance and cable excavation.",
          "Supervised site safety (EBR standards) and coordinated daily task lists to prevent infrastructure downtime.",
        ],
      },
      {
        duration: "During Studies",
        role: "Industrial Forklift Operator & General Hand",
        company: "Sören Thyr AB",
        bullets: [
          "Operated heavy industrial forklifts (up to 26+ tons) on complex demolition, relocation, and construction sites.",
          "Developed an early foundation in heavy equipment maintenance and rigorous jobsite safety compliance.",
        ],
      },
    ],
  },
  {
    icon: <Monitor className="h-5 w-5" />,
    title: "IT & Technology",
    subtitle: "Technical systems, AI & automation",
    color: "bg-emerald-500",
    borderColor: "border-emerald-200",
    hoverBorder: "hover:border-emerald-400",
    dotColor: "bg-emerald-400 group-hover:bg-emerald-500",
    jobs: [
      {
        role: "Systems Programming & AI Harness Engineering",
        company: "Self-directed / Tech Specialist",
        bullets: [
          "Created and maintain an active portfolio of over 100 development, hosting, and automation projects on GitHub.",
          "Design, build, and maintain custom software systems and API integrations as a highly advanced technical hobby.",
          "Setup custom AI environments (harnesses) and deploy/host local AI models on personal server hardware.",
          "Exceptional capability to learn, manage, and configure complex facility management software (CAFM) and building automation systems (BAS).",
        ],
      },
    ],
  },
  {
    icon: <PartyPopper className="h-5 w-5" />,
    title: "Vendor Management, Logistics & Events",
    subtitle: "Large-scale event coordination & brand management",
    color: "bg-rose-500",
    borderColor: "border-rose-200",
    hoverBorder: "hover:border-rose-400",
    dotColor: "bg-rose-400 group-hover:bg-rose-500",
    jobs: [
      {
        role: "Founder & Project Manager",
        company: "Own Event, Apparel & Media Businesses",
        bullets: [
          "Founded, planned, and managed major extreme sports festivals, competitions, and public events hosting thousands of attendees.",
          "Coordinated overall event logistics, including subcontractor and vendor procurement, site layouts, crowd safety planning, local permits, and temporary facilities.",
          "Designed, built, and maintained technical extreme sports facilities (such as downhill mountain bike parks in Hemlingby and Kläppen).",
        ],
      },
      {
        role: "Event Manager & Brand Representative",
        company: "Rockstar Energy Drink",
        bullets: [
          "Planned, budgeted, and executed large-scale promotional events, high-impact action-sport shows, and nightlife logistics for crowds of thousands.",
          "Negotiated vendor agreements, managed equipment hire, coordinated temporary site structures, and monitored safety protocols during high-traffic operations.",
        ],
      },
      {
        duration: "Ongoing",
        role: "Production & Logistics Assistant",
        company: "Grimborg Production",
        bullets: [
          "Manage complex logistics, safety planning, and ground transport for high-risk action sports film productions (Ruffriders).",
        ],
      },
      {
        duration: "Previously",
        role: "High-Tempo Service Staff / Waiter",
        company: "Gamla Grand & Gefle Choklateri",
        city: "Gävle",
        bullets: [
          "Developed exceptional stakeholder communication and fast-paced client service skills.",
        ],
      },
    ],
  },
];

const education = {
  program: "Business, Commerce & Administration Program",
  duration: "3 Years",
  school: "Borgarskolan",
  city: "Gävle",
  description: "Core focus on business management, economics, negotiation, and administration.",
};

const licenseGroups = [
  {
    category: "Driver\u2019s Licenses",
    icon: <Truck className="h-4 w-4" />,
    items: [
      { label: "B, BE, C, CE", note: "Heavy truck with trailer \u2013 fully qualified for logistics" },
    ],
  },
  {
    category: "Machinery Permits",
    icon: <Truck className="h-4 w-4" />,
    items: [
      { label: "Excavator & Wheel Loader License" },
      { label: "Heavy Forklift License (26+ tons)" },
      { label: "Snowmobile & ATV License" },
    ],
  },
  {
    category: "Safety Compliance",
    icon: <Shield className="h-4 w-4" />,
    items: [
      { label: "EBR Certification", note: "Swedish electrical excavation and utility safety" },
      { label: "Hot Work Certification", note: "Risk assessment and fire prevention" },
      { label: "SSG Entre Safety Passport", note: "Industrial and heavy plant environments" },
      { label: "Arlanda Airport Security Training", note: "Restricted zone security protocol training" },
      { label: "Safe Work on Road", note: "Stockholm City & Swedish Road Administration" },
    ],
  },
];

const sports = [
  {
    category: "Downhill Mountain Biking",
    achievements: [
      { count: 4, label: "Gold" },
      { count: 2, label: "Silver" },
      { count: 1, label: "Bronze" },
    ],
    context: "National Championship (SM) medals",
    description: "These achievements established a lifetime discipline, intense focus under pressure, and a proactive, goal-driven mindset.",
  },
  {
    category: "Alpine Skiing",
    achievements: [],
    context: "Competitive racer from age 4 to 15",
    description: "These achievements established a lifetime discipline, intense focus under pressure, and a proactive, goal-driven mindset.",
  },
];

const references = [
  { name: "Warner Music", url: "https://www.warnermusic.com" },
  { name: "Gävle Energi", url: "https://www.gavleenergi.se" },
  { name: "Toyota Center", url: "https://www.toyotacenter.se" },
  { name: "Ramirent", url: "https://www.ramirent.se" },
  { name: "Ski Star", url: "https://www.skistar.com" },
  { name: "Kläppen", url: "https://www.klappen.se" },
  { name: "Vattenfall", url: "https://www.vattenfall.com" },
  { name: "Red Bull", url: "https://www.redbull.com" },
  { name: "Monster Energy", url: "https://www.monsterenergy.com" },
  { name: "Rockstar Energy Drink", url: "https://www.rockstarenergy.com" },
  { name: "Ruffriders", url: "modal" },
];

/* ═══════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════ */

/* ─── Scroll Progress Bar ─── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-500 origin-left z-50"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

/* ─── Floating shapes for hero ─── */
function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large slow-moving gradient orb */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -right-20 h-[500px] w-[500px] rounded-full bg-blue-500/8 blur-[100px]"
      />
      <motion.div
        animate={{
          x: [0, -30, 50, 0],
          y: [0, 40, -10, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-amber-500/8 blur-[100px]"
      />
      <motion.div
        animate={{
          x: [0, 20, -40, 0],
          y: [0, 20, -30, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/3 h-[300px] w-[300px] rounded-full bg-emerald-500/5 blur-[80px]"
      />

      {/* Floating geometric shapes */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20 - (i % 6) * 8, 0],
            rotate: [0, 180 + i * 45, 360],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute border border-white/20 bg-white/[0.04] rounded-lg"
          style={{
            width: `${12 + (i % 6) * 10}px`,
            height: `${12 + (i % 6) * 10}px`,
            top: `${5 + i * 8}%`,
            left: `${i < 6 ? 3 + i * 15 : 8 + (i - 6) * 15}%`,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Stat Counter Card ─── */
function StatCounter({ icon, end, suffix, label }: { icon: React.ReactNode; end: number; suffix?: string; label: string }) {
  const { count, ref } = useCounter(end, 3500);
  return (
    <motion.div
      variants={scaleIn}
      custom={0}
      className="flex items-center gap-2.5 bg-white/[0.07] backdrop-blur-sm border border-white/[0.08] rounded-xl px-4 py-2.5 hover:bg-white/[0.12] hover:border-white/[0.15] transition-all duration-300 cursor-default"
    >
      <span className="text-amber-400">{icon}</span>
      <span ref={ref} className="text-lg font-bold tabular-nums">
        {count}{suffix}
      </span>
      <span className="text-sm text-slate-300">{label}</span>
    </motion.div>
  );
}

/* ─── Section Heading ─── */
function SectionHeading({ icon, color, title }: { icon: React.ReactNode; color: string; title: string }) {
  return (
    <motion.div variants={fadeUp} custom={0} className="flex items-center gap-3">
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className={cn("flex items-center justify-center h-10 w-10 rounded-xl text-white shadow-lg", color)}
      >
        {icon}
      </motion.div>
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{title}</h2>
    </motion.div>
  );
}

/* ─── Job Card (expandable) ─── */
function JobCard({ job, index, borderColor, hoverBorder, dotColor }: { job: Job; index: number; borderColor: string; hoverBorder: string; dotColor: string }) {
  const [expanded, setExpanded] = useState(false);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      className={cn(
        "group relative pl-7 border-l-2 rounded-r-lg transition-all duration-300",
        borderColor, hoverBorder
      )}
      onMouseEnter={() => !isMobile && setExpanded(true)}
      onMouseLeave={() => !isMobile && setExpanded(false)}
    >
      {/* Animated pulsing dot */}
      <motion.div
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className={cn("absolute left-[-6px] top-2.5 h-3 w-3 rounded-full ring-4 ring-background", dotColor)}
      />

      <Card className="border-none shadow-none hover:shadow-md bg-transparent group-hover:bg-card/50 transition-all duration-300">
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-col gap-2">
            {/* Header row */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <h4 className="font-bold text-foreground text-base leading-snug">{job.role}</h4>
                <div className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                  <Briefcase className="h-3.5 w-3.5" />
                  <span className="font-medium">{job.company}</span>
                  {job.city && (
                    <>
                      <ChevronRight className="h-3 w-3" />
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{job.city}</span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {job.duration && (
                  <Badge variant="secondary" className="text-xs font-medium whitespace-nowrap">
                    <Clock className="h-3 w-3 mr-1" />
                    {job.duration}
                  </Badge>
                )}
                {/* Mobile expand button */}
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="sm:hidden p-1 rounded-md hover:bg-muted transition-colors"
                >
                  <ChevronRight className={cn("h-4 w-4 transition-transform", expanded && "rotate-90")} />
                </button>
              </div>
            </div>

            {/* Bullet points */}
            <AnimatePresence>
              {expanded && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.8 }}
                  className="space-y-2 overflow-hidden"
                >
                  {job.bullets.map((bullet, b) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -12, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ delay: b * 0.06, type: "spring", stiffness: 500, damping: 25 }}
                      className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0 text-emerald-500/70" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ─── Mobile Nav ─── */
function MobileNav() {
  const [open, setOpen] = useState(false);
  const navItems = [
    { label: "Profile", href: "#profile" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Licenses", href: "#licenses" },
    { label: "Sports", href: "#sports" },
    { label: "References", href: "#references" },
  ];

  return (
    <div className="lg:hidden fixed bottom-6 right-6 z-40">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="h-12 w-12 rounded-full bg-foreground text-background shadow-xl flex items-center justify-center"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-14 right-0 bg-card border rounded-xl shadow-xl p-2 min-w-[180px]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors"
              >
                <ArrowRight className="h-3.5 w-3.5" />
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════ */
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <ScrollProgress />
      <MobileNav />

      {/* ═══════ HERO HEADER ═══════ */}
      <motion.header
        ref={heroRef}
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white"
      >
        <FloatingShapes />

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="flex flex-col gap-7"
          >
            {/* Name with gradient text */}
            <motion.h1
              variants={fadeUp}
              custom={0}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight bg-gradient-to-r from-white via-white to-slate-400 bg-clip-text text-transparent"
            >
              {contact.name}
            </motion.h1>

            {/* Title with animated underline */}
            <motion.div variants={fadeUp} custom={1} className="relative">
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold text-amber-400">
                {contact.title}
              </p>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1 h-0.5 bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-500 rounded-full origin-left"
              />
            </motion.div>

            {/* Contact info */}
            <motion.div
              variants={staggerFast}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm sm:text-base"
            >
              {[
                {
                  icon: <Phone className="h-4 w-4" />,
                  text: contact.phone,
                  href: `tel:${contact.phone.replace(/\s/g, "")}`,
                },
                {
                  icon: <Mail className="h-4 w-4" />,
                  text: contact.email,
                  href: `mailto:${contact.email}`,
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  ),
                  text: "WhatsApp",
                  href: `https://wa.me/${contact.phone.replace(/[\s+]/g, "")}`,
                },
                {
                  icon: <MapPin className="h-4 w-4" />,
                  text: contact.location,
                },
                {
                  icon: <Calendar className="h-4 w-4" />,
                  text: `Born ${contact.born}`,
                },
              ].map((item) => (
                <motion.a
                  key={item.text}
                  variants={fadeIn}
                  custom={0}
                  href={item.href || undefined}
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors duration-200 group"
                >
                  <span className="group-hover:scale-110 transition-transform duration-200">{item.icon}</span>
                  <span>{item.text}</span>
                </motion.a>
              ))}
            </motion.div>

            {/* Location note badge */}
            <motion.div variants={fadeUp} custom={2}>
              <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 rounded-full px-4 py-1.5 text-sm">
                <Zap className="h-3.5 w-3.5" />
                <span>{contact.locationNote}</span>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-3 pt-2"
            >
              <StatCounter icon={<Shield className="h-5 w-5" />} end={5} suffix="+" label="Safety Certs" />
              <StatCounter icon={<Target className="h-5 w-5" />} end={100} suffix="+" label="Tech Projects" />
              <StatCounter icon={<Briefcase className="h-5 w-5" />} end={15} suffix="+" label="Years Experience" />
              <StatCounter icon={<Trophy className="h-5 w-5" />} end={7} suffix="×" label="National Medals" />
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </motion.header>

      {/* ═══════ MAIN CONTENT ═══════ */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="space-y-14 sm:space-y-20">

          {/* ── PROFILE ── */}
          <section id="profile">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-5"
            >
              <SectionHeading icon={<Users className="h-5 w-5" />} color="bg-blue-500" title="Profile" />

              <motion.div variants={fadeUp} custom={1} className="space-y-4">
                {profileTexts.map((para, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    custom={i + 1}
                    className="relative group"
                  >
                    <Card className="border-none shadow-sm bg-muted/30 hover:bg-muted/50 hover:shadow-md transition-all duration-300">
                      <CardContent className="p-5 sm:p-6">
                        <p className="text-muted-foreground leading-[1.8] text-[15px]">{para}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </section>

          {/* ── WORK EXPERIENCE ── */}
          <section id="experience">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-10"
            >
              <SectionHeading icon={<Briefcase className="h-5 w-5" />} color="bg-slate-700" title="Work Experience" />

              {workSections.map((section, i) => (
                <motion.div key={section.title} className="space-y-5">
                  {/* Sub-section header */}
                  <motion.div variants={fadeUp} custom={i} className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={cn("flex items-center justify-center h-8 w-8 rounded-lg text-white shadow-md", section.color)}
                      >
                        {section.icon}
                      </motion.div>
                      <h3 className="text-xl font-bold">{section.title}</h3>
                    </div>
                    {section.subtitle && (
                      <p className="text-sm text-muted-foreground ml-11">{section.subtitle}</p>
                    )}
                  </motion.div>

                  {/* Job cards */}
                  <motion.div
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    className="space-y-4"
                  >
                    {section.jobs.map((job, j) => (
                      <JobCard
                        key={`${section.title}-${j}`}
                        job={job}
                        index={j}
                        borderColor={section.borderColor}
                        hoverBorder={section.hoverBorder}
                        dotColor={section.dotColor}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* ── EDUCATION ── */}
          <section id="education">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-5"
            >
              <SectionHeading icon={<GraduationCap className="h-5 w-5" />} color="bg-violet-500" title="Education" />

              <motion.div
                custom={1}
                variants={fadeUp}
                className="group relative pl-7 border-l-2 border-violet-200 hover:border-violet-400 transition-all duration-300 rounded-r-lg"
              >
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-[-6px] top-3 h-3 w-3 rounded-full bg-violet-400 group-hover:bg-violet-500 ring-4 ring-background"
                />
                <Card className="border-none shadow-none hover:shadow-md bg-transparent group-hover:bg-card/50 transition-all duration-300">
                  <CardContent className="p-4 sm:p-5 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-base">{education.program}</h4>
                      <Badge variant="secondary" className="text-xs font-medium">
                        <Clock className="h-3 w-3 mr-1" />
                        {education.duration}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span className="font-medium">{education.school}</span>
                      <ChevronRight className="h-3 w-3" />
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{education.city}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{education.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </section>

          {/* ── LICENSES ── */}
          <section id="licenses">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-6"
            >
              <SectionHeading icon={<Shield className="h-5 w-5" />} color="bg-teal-500" title="Licenses & Certifications" />

              <div className="grid gap-5 sm:grid-cols-3">
                {licenseGroups.map((group, gi) => (
                  <motion.div key={group.category} custom={gi + 1} variants={fadeUp}>
                    <Card className="border-none shadow-sm bg-muted/30 hover:bg-muted/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                      <CardContent className="p-5 space-y-3.5">
                        <div className="flex items-center gap-2 text-teal-600">
                          {group.icon}
                          <h4 className="font-bold text-sm">{group.category}</h4>
                        </div>
                        <ul className="space-y-2">
                          {group.items.map((item, ii) => (
                            <motion.li
                              key={ii}
                              whileHover={{ x: 4 }}
                              className="flex items-start gap-2 text-sm text-muted-foreground transition-transform duration-200"
                            >
                              <ChevronRight className="h-3.5 w-3.5 mt-0.5 shrink-0 text-teal-500" />
                              <span>
                                {item.label}
                                {item.note && (
                                  <span className="text-xs text-muted-foreground/70 block mt-0.5">{item.note}</span>
                                )}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* ── ATHLETIC ACHIEVEMENTS ── */}
          <section id="sports">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-6"
            >
              <SectionHeading icon={<Trophy className="h-5 w-5" />} color="bg-orange-500" title="Athletic Achievements" />

              <div className="space-y-5">
                {sports.map((sport, si) => (
                  <motion.div key={sport.category} custom={si + 1} variants={fadeUp}>
                    <Card className="border-none shadow-sm bg-muted/30 hover:bg-muted/50 hover:shadow-md transition-all duration-300 overflow-hidden">
                      <CardContent className="p-5 sm:p-6 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <h4 className="font-bold text-base">{sport.category}</h4>
                          <p className="text-sm text-muted-foreground italic">{sport.context}</p>
                        </div>

                        {sport.achievements.length > 0 && (
                          <div className="flex flex-wrap gap-3">
                            {sport.achievements.map((a, ai) => {
                              const colors = [
                                "bg-amber-100 text-amber-800 border-amber-300",
                                "bg-slate-100 text-slate-700 border-slate-300",
                                "bg-orange-100 text-orange-800 border-orange-300",
                              ];
                              return (
                                <motion.div
                                  key={ai}
                                  whileHover={{ scale: 1.05, y: -2 }}
                                  className={cn(
                                    "flex items-center gap-2 rounded-lg px-4 py-2 border text-sm font-bold",
                                    colors[ai]
                                  )}
                                >
                                  <Award className="h-4 w-4" />
                                  <span className="text-lg">{a.count}</span>
                                  <span>{a.label}</span>
                                </motion.div>
                              );
                            })}
                          </div>
                        )}

                        <p className="text-sm text-muted-foreground leading-relaxed">{sport.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* ── REFERENCES ── */}
          <section id="references">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-6"
            >
              <SectionHeading icon={<Star className="h-5 w-5" />} color="bg-cyan-500" title="References & Partners" />

              <motion.div
                custom={1}
                variants={fadeUp}
                className="space-y-4"
              >
                <p className="text-sm text-muted-foreground">
                  References are gladly provided upon request. Throughout my career, I have successfully executed
                  projects and managed vendor agreements alongside partners such as:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {references.map((ref, ri) => (
                    <motion.div
                      key={ref.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: ri * 0.04, duration: 0.3 }}
                    >
                      {ref.url === "modal" ? (
                        <Dialog>
                          <DialogTrigger asChild>
                            <div className="px-4 py-2 text-sm rounded-lg border border-slate-600 bg-slate-800 text-white hover:bg-slate-700 hover:border-slate-400 transition-all duration-200 cursor-pointer select-none">
                              {ref.name}
                            </div>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-3xl">
                            <DialogTitle className="sr-only">Ruffriders</DialogTitle>
                            <div className="aspect-video w-full">
                              <iframe
                                className="w-full h-full rounded-lg"
                                src="https://www.youtube.com/embed/Zhr1gAa1D6U"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            </div>
                          </DialogContent>
                        </Dialog>
                      ) : (
                        <a href={ref.url} target="_blank" rel="noopener noreferrer">
                          <div className="px-4 py-2 text-sm rounded-lg border border-slate-600 bg-slate-800 text-white hover:bg-slate-700 hover:border-slate-400 transition-all duration-200 cursor-pointer select-none">
                            {ref.name}
                          </div>
                        </a>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </section>

        </div>
      </main>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t bg-muted/20 mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {contact.name}
          </div>
          <div className="flex items-center gap-5">
            <motion.a
              whileHover={{ scale: 1.1 }}
              href={`mailto:${contact.email}`}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Phone"
            >
              <Phone className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="https://whynotproductions.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors text-xs"
            >
              Why Not Productions
            </motion.a>
          </div>
        </div>
      </footer>
    </div>
  );
}
