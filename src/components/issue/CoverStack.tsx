"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";

const TILT = [-5, 3, -1.5];
const POS = ["left-[2%] top-[6%] w-[54%]", "right-[2%] top-[0%] w-[50%]", "left-[22%] top-[34%] w-[56%]"];

/** Three cover prints, shown at their true colour and proportions. */
export function CoverStack({ picks }: { picks: { src: string; name: string; slug: string }[] }) {
  return (
    <MotionConfig reducedMotion="user">
    <div className="relative h-[118vw] max-h-[760px] md:h-[70vw] lg:h-[64vh] lg:max-h-[700px]">
      {picks.map((p, i) => (
        <motion.div
          key={p.slug}
          className={`absolute ${POS[i]}`}
          initial={{ y: 60, opacity: 0, rotate: TILT[i] * 2 }}
          animate={{ y: 0, opacity: 1, rotate: TILT[i] }}
          transition={{ duration: 0.7, delay: 1.35 + i * 0.12, ease: [0.2, 1.2, 0.3, 1] }}
          whileHover={{ rotate: 0, y: -8, zIndex: 10 }}
        >
          <Link href={`/feature/${p.slug}`} data-cursor="read" className="print-card block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={encodeURI(p.src)} alt={`${p.name}, cover work`} className="w-full h-auto block" fetchPriority={i === 0 ? "high" : "auto"} />
            <span className="block py-2 text-center label">{p.name}</span>
          </Link>
        </motion.div>
      ))}
    </div>
    </MotionConfig>
  );
}
