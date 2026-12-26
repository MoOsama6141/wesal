import { motion } from "framer-motion";
import { Heart, Send, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { fadeUp, staggerContainer, viewportOnce } from "../utils/motion";
import FloatingPetals from "./decor/FloatingPetals";
import SectionHeading from "./ui/SectionHeading";

const icons = [Sparkles, Send, Heart];

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section
      id="how"
      className="section-padding relative overflow-hidden bg-cream"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/50 to-transparent"
        aria-hidden="true"
      />
      <FloatingPetals variant="corners" />

      <div className="container-wesal relative z-10">
        <SectionHeading heading={t.how.heading} />

        <motion.ol
          className="relative mx-auto grid max-w-5xl gap-10 md:grid-cols-3 md:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {/* Desktop connector line */}
          <div
            className="pointer-events-none absolute start-[16.5%] end-[16.5%] top-10 hidden h-px bg-gradient-to-r from-bronze/20 via-champagne to-bronze/20 md:block"
            aria-hidden="true"
          />

          {t.how.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <motion.li
                key={step.number}
                variants={fadeUp}
                className="relative flex flex-col items-center text-center md:items-center"
              >
                {/* Mobile vertical connector */}
                {/* {index < t.how.steps.length - 1 ? (
                  <div
                    className="absolute start-1/2 top-[5.5rem] h-[calc(100%-2rem)] w-px -translate-x-1/2 bg-gradient-to-b from-champagne to-transparent sm:hidden"
                    aria-hidden="true"
                  />
                ) : null} */}

                <div className="relative z-10 mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-champagne/60 bg-cream shadow-[var(--shadow-soft)]">
                  <Icon className="h-7 w-7 text-bronze" strokeWidth={1.4} />
                  <span className="absolute -top-2 -end-1 font-display text-sm text-gold">
                    {step.number}
                  </span>
                </div>

                <h3 className="mb-3 font-display text-2xl text-espresso">
                  {step.title}
                </h3>
                <p className="max-w-xs text-sm leading-relaxed text-espresso-muted sm:text-base">
                  {step.description}
                </p>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
