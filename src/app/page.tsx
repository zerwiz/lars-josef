"use client";

import { motion } from "framer-motion";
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
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

/* ─── animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: "easeOut" },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.07 } },
};

/* ─── data ─── */
const contact = {
  name: "Lars-Josef Lindbom",
  title: "Entreprenör, Arbetsledare & Maskinförare",
  location: "Sippola, Finland",
  phone: "+46 737 325 656",
  email: "Josef.lindbom@gmail.com",
  born: 1987,
};

const profile = `Jag är en fixare och problemlösare ut i fingerspetsarna – oavsett om det handlar om tunga maskiner, stora event eller avancerad teknik. Med en bakgrund som elitidrottare på SM-nivå, mångårig erfarenhet inom tung entreprenad samt ett starkt engagemang inom extremsportfilmer och event som Ruffriders, har jag utvecklat en unik förmåga att alltid hitta lösningar där andra ser hinder. På senare tid har jag även kanaliserat mitt starka driv in i AI-teknik, där jag på egen hand bygger system, utvecklar anpassade AI-harnesses och hostar egna lokala modeller hemma. Jag arbetar effektivt, trivs när tempot är högt och har en positiv inställning som smittar av sig på omgivningen. Om intresse finns visar jag mer än gärna upp exempel på de system och projekt jag jobbar på och bygger just nu.`;

interface Job {
  duration?: string;
  role: string;
  company: string;
  city?: string;
  description: string;
}

interface Section {
  icon: React.ReactNode;
  title: string;
  color: string;
  jobs: Job[];
}

const workSections: Section[] = [
  {
    icon: <Truck className="h-5 w-5" />,
    title: "Entreprenad & Maskin",
    color: "bg-amber-500",
    jobs: [
      {
        role: "Entreprenör, Arbetsledare & Maskinförare",
        company: "Lindboms Schakt",
        description:
          "Drivit egna projekt inom mark och anläggning, kört bil-trailer åt Toyota Center, samt räknat på jobb och arbetslett personal. Erfarenhet av lastbilskörning på flera olika arbetsplatser.",
      },
      {
        role: "Arbetsledare & Maskinist",
        company: "Nässelgrundet",
        city: "Stockholm",
        description:
          "Ansvarat för arbetsledning på plats. Omfattande erfarenhet av precisionsarbete med hjulgrävare.",
      },
      {
        role: "Maskinist & Elektriker",
        company: "Vattenfall",
        description:
          "Ansvarig för företagets Volvo lastbils-skylift. Kombinerat maskinkörning med tekniskt elarbete och underhåll.",
      },
      {
        role: "Maskinist / Montör",
        company: "El-Tel",
        city: "Stockholm",
        description:
          "Byggnation och renovering av fiberanläggningar. Lastbilskörning i samband med projektuppdragen.",
      },
      {
        role: "Maskinist & Arbetsledare",
        company: "Eskilstuna Energi",
        description:
          "Utfört entreprenadarbete och maskintjänster för energisektorn, inklusive fiberutbyggnad samt arbetsledning av personal på plats.",
      },
      {
        duration: "5 år",
        role: "Maskinförare (Inhyrd via Lindboms Schakt)",
        company: "Gävle Energi",
        city: "Gävle",
        description:
          "Arbetade med kabelgrävning, service på elnätet samt ansvarade för säkerhet, precision och arbetsledning under projekttiden.",
      },
      {
        duration: "Studietid",
        role: "Maskinförare & Allt-i-allo",
        company: "Sören Thyr AB",
        description:
          "Körning av tunga truckar (upp till 26 ton+) på byggarbetsplatser, rivningar, flyttar och allmän maskinkörning.",
      },
    ],
  },
  {
    icon: <Monitor className="h-5 w-5" />,
    title: "IT & Teknik (Hobby)",
    color: "bg-emerald-500",
    jobs: [
      {
        role: "Programmering & AI-utveckling",
        company: "Egen regi",
        description:
          "Utvecklar system och egna applikationer. Sätter upp AI-miljöer (harnesses), integrerar API:er och hostar/driftar lokala AI-modeller på egen hårdvara hemma. Djup förståelse för logik, systemarkitektur och teknisk problemlösning.",
      },
    ],
  },
  {
    icon: <PartyPopper className="h-5 w-5" />,
    title: "Event, Försäljning & Media",
    color: "bg-rose-500",
    jobs: [
      {
        role: "Säljare & Eventansvarig",
        company: "Rockstar Energy Drink",
        description:
          "Försäljning av dryck samt planering och genomförande av event, uppvisningar och krogaktiviteter.",
      },
      {
        role: "Grundare & Projektledare",
        company: "Egna företag (Event, Kläder, Sponsring)",
        description:
          "Arrangerar tävlingar och festivaler. Byggnation av extremsportbanor (t.ex. cykelbanor i Hemlingby och Kläppen) samt filmproduktion och redigering.",
      },
      {
        duration: "Löpande",
        role: "Produktionsassistent",
        company: "Grimborg Production",
        description:
          "Assisterar vid inspelning och logistik för Ruffrider-filmerna.",
      },
      {
        duration: "Tidigare",
        role: "Servitör",
        company: "Gamla Grand & Gefle Choklateri",
        city: "Gävle",
        description: "Servering och kundbemötande i ett högt tempo.",
      },
    ],
  },
];

const education = [
  {
    duration: "3 år",
    program: "Handelsprogrammet",
    school: "Borgarskolan",
    city: "Gävle",
  },
];

const licenses = [
  {
    category: "Körkort",
    items: ["B", "BE", "C", "CE (Tung lastbil med släp)"],
  },
  {
    category: "Maskin",
    items: [
      "Grävmaskin- och Lastmaskinsbevis",
      "Truckkort (26 ton+)",
      "Skoter- & fyrhjulingskort",
    ],
  },
  {
    category: "Licenser",
    items: [
      "EBR-licens",
      "Heta Arbeten",
      "Arlanda-utbildning",
      "SSG Entre / Säkerhetslicens",
      "Arbete på väg (Sthlm Stad)",
      "Säkerhet/Miljö på väg (Vägverket)",
    ],
  },
];

const sports = [
  {
    category: "Cykling",
    achievements: ["4 SM-guld", "2 SM-silver", "1 SM-brons"],
    disciplines: "MTB, Downhill & 4x",
  },
  {
    category: "Alpint",
    achievements: [],
    disciplines: "Tävlingsåkare från 4 till 15 års ålder",
  },
];

const references = [
  "Lindboms Schakt",
  "Gävle Energi",
  "Gävle Festvåning",
  "Gävle Choklateri",
  "IKEA",
  "Jet Pack",
  "Ski Star",
  "Kläppen",
  "Ramirent",
  "Toyota Center",
  "Sören Thyr AB",
  "Rockstar Energy Drink",
  "Red Bull",
  "Monster Energy",
  "Ruffriders",
];

/* ─── components ─── */

function JobCard({
  job,
  index,
}: {
  job: Job;
  index: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      className="group relative pl-6 border-l-2 border-muted hover:border-primary/50 transition-colors"
    >
      <div className="absolute left-[-5px] top-2 h-2.5 w-2.5 rounded-full bg-muted group-hover:bg-primary transition-colors" />
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-semibold text-foreground">{job.role}</h4>
          {job.duration && (
            <Badge variant="secondary" className="text-xs font-normal">
              {job.duration}
            </Badge>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <Briefcase className="h-3.5 w-3.5" />
          <span>{job.company}</span>
          {job.city && (
            <>
              <ChevronRight className="h-3 w-3" />
              <MapPin className="h-3.5 w-3.5" />
              <span>{job.city}</span>
            </>
          )}
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mt-1">
          {job.description}
        </p>
      </div>
    </motion.div>
  );
}

function WorkSection({ section, index }: { section: Section; index: number }) {
  return (
    <motion.section
      custom={index}
      variants={fadeUp}
      className="space-y-5"
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex items-center justify-center h-9 w-9 rounded-lg text-white ${section.color}`}
        >
          {section.icon}
        </div>
        <h3 className="text-xl font-bold text-foreground">{section.title}</h3>
      </div>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className="space-y-5"
      >
        {section.jobs.map((job, j) => (
          <JobCard key={`${section.title}-${j}`} job={job} index={j} />
        ))}
      </motion.div>
    </motion.section>
  );
}

/* ─── main page ─── */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ─── HERO HEADER ─── */}
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* decorative background pattern */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>
        {/* gradient orbs */}
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight"
              >
                {contact.name}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-lg sm:text-xl text-blue-300 font-medium"
              >
                {contact.title}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-wrap gap-3 sm:gap-4 text-sm sm:text-base"
            >
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{contact.phone}</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{contact.email}</span>
              </a>
              <span className="flex items-center gap-2 text-slate-300">
                <MapPin className="h-4 w-4" />
                <span>{contact.location}</span>
              </span>
              <span className="flex items-center gap-2 text-slate-300">
                <Calendar className="h-4 w-4" />
                <span>Född {contact.born}</span>
              </span>
            </motion.div>

            {/* quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              {[
                { icon: <Trophy className="h-4 w-4" />, label: "7 SM-medaljer" },
                { icon: <Briefcase className="h-4 w-4" />, label: "15+ års erfarenhet" },
                { icon: <Truck className="h-4 w-4" />, label: "CE Körkort" },
                { icon: <Shield className="h-4 w-4" />, label: "6+ Licenser" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs sm:text-sm"
                >
                  {stat.icon}
                  <span>{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* ─── MAIN CONTENT ─── */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-12 sm:space-y-16"
        >
          {/* ── PROFILE ── */}
          <motion.section custom={0} variants={fadeUp}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-blue-500 text-white">
                <Users className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold">Profil</h2>
            </div>
            <Card className="border-none shadow-sm bg-muted/40">
              <CardContent className="p-5 sm:p-6">
                <p className="text-muted-foreground leading-relaxed text-[15px]">
                  {profile}
                </p>
              </CardContent>
            </Card>
          </motion.section>

          <Separator className="bg-border" />

          {/* ── WORK EXPERIENCE ── */}
          <div className="space-y-12">
            <motion.div custom={1} variants={fadeUp}>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-slate-700 text-white">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold">Arbetslivserfarenhet</h2>
              </div>
            </motion.div>

            {workSections.map((section, i) => (
              <WorkSection key={section.title} section={section} index={i + 2} />
            ))}
          </div>

          <Separator className="bg-border" />

          {/* ── EDUCATION ── */}
          <motion.section custom={5} variants={fadeUp} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-violet-500 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold">Utbildning</h2>
            </div>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                className="group relative pl-6 border-l-2 border-muted hover:border-violet-500/50 transition-colors"
              >
                <div className="absolute left-[-5px] top-2 h-2.5 w-2.5 rounded-full bg-muted group-hover:bg-violet-500 transition-colors" />
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold">{edu.program}</h4>
                    <Badge variant="secondary" className="text-xs font-normal">
                      {edu.duration}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{edu.school}</span>
                    <ChevronRight className="h-3 w-3" />
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{edu.city}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.section>

          <Separator className="bg-border" />

          {/* ── LICENSES ── */}
          <motion.section custom={6} variants={fadeUp} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-teal-500 text-white">
                <Shield className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold">Körkort & Licenser</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {licenses.map((group) => (
                <Card
                  key={group.category}
                  className="border-none shadow-sm bg-muted/40"
                >
                  <CardContent className="p-4 sm:p-5 space-y-3">
                    <h4 className="font-semibold text-sm">{group.category}</h4>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <ChevronRight className="h-3.5 w-3.5 mt-0.5 shrink-0 text-teal-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.section>

          <Separator className="bg-border" />

          {/* ── SPORTS ── */}
          <motion.section custom={7} variants={fadeUp} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-orange-500 text-white">
                <Trophy className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold">Idrottsliga Meriter</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {sports.map((sport) => (
                <Card
                  key={sport.category}
                  className="border-none shadow-sm bg-muted/40"
                >
                  <CardContent className="p-4 sm:p-5 space-y-3">
                    <h4 className="font-semibold text-sm">{sport.category}</h4>
                    {sport.achievements.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {sport.achievements.map((a) => (
                          <Badge
                            key={a}
                            className="bg-orange-100 text-orange-800 hover:bg-orange-100 border-orange-200"
                          >
                            <Award className="h-3 w-3 mr-1" />
                            {a}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                    <p className="text-sm text-muted-foreground">
                      {sport.disciplines}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.section>

          <Separator className="bg-border" />

          {/* ── REFERENCES ── */}
          <motion.section custom={8} variants={fadeUp} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-cyan-500 text-white">
                <Star className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold">
                Samarbetspartners & Referenser
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {references.map((ref) => (
                <Badge
                  key={ref}
                  variant="outline"
                  className="py-1.5 px-3 text-sm font-normal"
                >
                  {ref}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-muted-foreground italic">
              Referenser lämnas gärna vid förfrågan.
            </p>
          </motion.section>
        </motion.div>
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="border-t bg-muted/30 mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>
            &copy; {new Date().getFullYear()} {contact.name}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="hover:text-foreground transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="hover:text-foreground transition-colors"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href="https://www.ruffriders.se"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1"
            >
              <span className="text-xs">Ruffriders</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
