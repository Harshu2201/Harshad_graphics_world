import { motion } from "framer-motion";
import { Film, Megaphone, Target, Bot, PenTool, BarChart3, Clapperboard, Video, Share2 } from "lucide-react";

const experiences = [
  {
    icon: Film,
    role: "AI Movie Creator & Video Generator",
    org: "Independent Studio",
    period: "2024 — Present",
    desc: "Directing cinematic short films end-to-end using Runway, Kling, Sora-style pipelines — from concept to final grade.",
    tags: ["AI Video", "Runway", "Kling", "Prompt Direction"],
  },
  {
    icon: Bot,
    role: "Social Media Manager (AI-First)",
    org: "6 Brand Accounts",
    period: "2023 — Present",
    desc: "Running AI-driven content engines across 6 Instagram brands — strategy, creatives, calendars & analytics.",
    tags: ["Content Strategy", "AI Workflows", "Growth"],
  },
  {
    icon: Target,
    role: "Meta Ads Strategist",
    org: "Freelance & Startup Retainers",
    period: "2023 — Present",
    desc: "Full-funnel Meta Ads: audience research, creative testing, pixel setup and scaling ROAS on Instagram & Facebook.",
    tags: ["Meta Ads", "Retargeting", "Creative Testing"],
  },
  {
    icon: Megaphone,
    role: "Business Meta Suite Specialist",
    org: "Multi-brand Operations",
    period: "2023 — Present",
    desc: "Managing accounts, catalogs, pixels & conversions API inside Meta Business Suite for scaled brand operations.",
    tags: ["Meta Suite", "Pixel", "CAPI", "Catalogs"],
  },
  {
    icon: PenTool,
    role: "Graphic Designer",
    org: "EIC Club",
    period: "Experience",
    desc: "Creating visual graphics and design assets for EIC Club communications.",
    tags: ["Graphic Design", "Creative Assets", "Visual Communication"],
  },
  {
    icon: BarChart3,
    role: "Digital Marketing Executive",
    org: "Practical Edu Skills",
    period: "Experience",
    desc: "Supporting digital marketing and promotional content for Practical Edu Skills.",
    tags: ["Digital Marketing", "Campaigns", "Content"],
  },
  {
    icon: Clapperboard,
    role: "AI Video Editor & B-roll Generator",
    org: "Gogember",
    period: "Freelance",
    desc: "Editing AI-powered videos and generating B-roll footage for freelance projects.",
    tags: ["AI Video Editing", "B-roll", "Freelance"],
  },
  {
    icon: Video,
    role: "AI Video Editor",
    org: "CAFFEINATEYES",
    period: "Experience",
    desc: "Editing AI video content for CAFFEINATEYES.",
    tags: ["AI Video", "Video Editing", "Creative Production"],
  },
  {
    icon: Share2,
    role: "Social Media Management",
    org: "Xplorevo · Xplorevo Tech Network · E-Cell MESWCOE · AI with Harshuuu · Veripeers",
    period: "Managed brands",
    desc: "Managing social media content and presence across these brands and communities.",
    tags: ["Social Media", "Content Management", "Brand Accounts"],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-3xl"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-neon-blue font-body">Experience</span>
          <h2 className="section-title gradient-text mt-2">Selected work & roles.</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((e, i) => (
            <motion.div
              key={e.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 border border-border flex items-center justify-center">
                  <e.icon className="w-5 h-5 text-neon-blue group-hover:text-neon-pink transition-colors" />
                </div>
                <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body">
                  {e.period}
                </span>
              </div>
              <h3 className="font-heading text-2xl text-foreground tracking-wider">{e.role}</h3>
              <p className="text-sm text-neon-purple font-body font-medium mb-3">{e.org}</p>
              <p className="text-sm text-foreground/70 font-body mb-4">{e.desc}</p>
              <div className="flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-body bg-muted/40 border border-border text-foreground/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
