// src/components/Portfolio.jsx
import { motion } from "framer-motion";
import { Eye, Heart, MessageCircle } from "lucide-react";
import { Section, PhotoPlaceholder, fadeUp } from "./primitives";
import { IMG } from "./images";

// Real Reels. Views come from her own Reel insights; likes and comments
// are the totals shown on the post itself (on collab posts these are
// shared with the partner account). Leave a value as "" to hide that
// pill. A card is only a link when it has a url.
const cards = [
  {
    label: "BARISTA & CO",
    url: "https://www.instagram.com/reel/DKl10OMs5OM/",
    views: "1.1M",
    likes: "41.8K",
    comments: "24",
    img: IMG.baristaReel,
  },
  {
    label: "ENKATA WATCHES",
    url: "https://www.instagram.com/reel/DYo4UsQqrLA/",
    views: "21K",
    likes: "447",
    comments: "51",
    img: IMG.enkataReel,
  },
  {
    label: "DOCTOR ZENG",
    url: "https://www.instagram.com/reel/Dcy1PEQxsYd/",
    views: "9.7K", 
    likes: "316", 
    comments: "53",
    img: IMG.doctorZeng,
  },
  {
    label: "LUMI HAIR & BEAUTY",
    url: "https://www.instagram.com/reel/DWqFC8SCKlh/",
    views: "8.8K",
    likes: "423",
    comments: "24",
    img: IMG.lumiHair,
  },
];

// Small pill showing one engagement stat (views/likes/comments) with an icon
function Stat({ icon, value }) {
  return (
    <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-brand px-2 py-1 text-[10px] font-bold text-brand-foreground">
      {icon}
      {value}
    </span>
  );
}

export function Portfolio() {
  return (
    <Section id="portfolio">
      {/* Heading + "Performance Highlights" tag */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <motion.h2
          variants={fadeUp}
          className="font-display text-[clamp(2.5rem,9vw,7rem)] font-black uppercase leading-none text-brand"
        >
          CONTENT
          <br />
          PORTFOLIO
        </motion.h2>
        <motion.span
          variants={fadeUp}
          className="rounded-full bg-[oklch(0.85_0.07_245)] px-5 py-2 text-xs font-bold uppercase tracking-widest text-ink"
        >
          Performance Highlights
        </motion.span>
      </div>

      {/* Content cards — 2x2 grid on phones, a single row from md up.
          On desktop the decorative filler blocks on either end give the
          row a "carousel" feel. Each card fades up on scroll with a
          staggered delay, plus a subtle lift-on-hover */}
      <div className="relative mt-10 grid flex-1 grid-cols-2 items-center justify-items-center gap-4 overflow-hidden md:flex md:justify-center md:gap-5">
        <div className="hidden h-[60%] w-24 shrink-0 rounded-[2rem] bg-[oklch(0.86_0.005_60)] opacity-50 md:block" />
        {cards.map((c, i) => {
          // Render as a link only when a Reel url is provided
          const Card = c.url ? motion.a : motion.div;
          const linkProps = c.url ? { href: c.url, target: "_blank", rel: "noreferrer" } : {};
          const hasStats = c.views || c.likes || c.comments;

          return (
            <Card
              key={c.label}
              {...linkProps}
              variants={fadeUp}
              whileHover={{
                y: -8,
              }}
              transition={{
                delay: i * 0.1,
              }}
              className="flex w-full max-w-[260px] flex-1 flex-col gap-3 rounded-[2rem] bg-paper p-4 shadow-xl ring-1 ring-ink/10"
            >
              <span className="text-center text-[11px] font-black uppercase tracking-widest text-ink">
                {c.label}
              </span>
              <PhotoPlaceholder className="aspect-[9/14] w-full" rounded="rounded-2xl" src={c.img} />
              {hasStats && (
                <div className="flex justify-between gap-1">
                  {c.views && <Stat icon={<Eye className="h-3 w-3" />} value={c.views} />}
                  {c.likes && <Stat icon={<Heart className="h-3 w-3" />} value={c.likes} />}
                  {c.comments && <Stat icon={<MessageCircle className="h-3 w-3" />} value={c.comments} />}
                </div>
              )}
              {/* Only shown on linked cards, so visitors know to click */}
              {c.url && (
                <span className="text-center text-[10px] font-bold uppercase tracking-widest text-ink/50">
                  Watch on Instagram →
                </span>
              )}
            </Card>
          );
        })}
        <div className="hidden h-[60%] w-24 shrink-0 rounded-[2rem] bg-[oklch(0.86_0.005_60)] opacity-50 md:block" />
      </div>
    </Section>
  );
}