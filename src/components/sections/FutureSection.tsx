import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Infinity as InfinityIcon, Heart, Star, Sparkles } from "lucide-react";

const FutureSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const promises = [
    "To love you with all that I am, every single day.",
    "To grow with you in faith, never losing sight of what matters most.",
    "To be your safe place, your biggest supporter, your forever home.",
    "To choose you, again and again, through every season of life.",
    "To walk beside you, hand in hand, wherever God leads us.",
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-soft relative overflow-hidden">
      {/* Animated Stars Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${5 + i * 8}%`,
              top: `${10 + (i % 4) * 22}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          >
            <Star className="w-3 h-3 text-gold/40 fill-gold/20" />
          </motion.div>
        ))}
      </div>

      {/* Forward-moving lines */}
      <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent"
            style={{ top: `${-50 + i * 50}px` }}
            animate={{
              opacity: [0, 0.5, 0],
              scaleX: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1,
            }}
          />
        ))}
      </div>

      <div className="container max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-flex items-center justify-center mb-8"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold/30 to-primary/20 flex items-center justify-center">
              <InfinityIcon className="w-8 h-8 text-gold" />
            </div>
          </motion.div>

          <span className="text-gold uppercase tracking-[0.3em] text-sm font-body">
            Looking Ahead
          </span>
          <h2 className="text-4xl md:text-5xl font-script italic text-foreground mt-4">
            Promises & The Future
          </h2>
          <p className="text-muted-foreground font-body mt-4 max-w-lg mx-auto">
            As we step into each new day together, these are the promises I hold in my heart for you.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Promises List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-card rounded-3xl p-8 md:p-12 shadow-romantic border border-primary/10"
        >
          <ul className="space-y-6">
            {promises.map((promise, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="flex items-start gap-4 group"
              >
                <div className="flex-shrink-0 mt-1">
                  <Heart className="w-5 h-5 text-primary fill-primary/30 group-hover:fill-primary/60 transition-all duration-300" />
                </div>
                <p className="text-lg md:text-xl font-body text-foreground group-hover:text-primary transition-colors duration-300">
                  {promise}
                </p>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Closing Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-gold" />
            <p className="text-xl font-script italic text-foreground">
              Together, with God's grace, forever.
            </p>
            <Sparkles className="w-5 h-5 text-gold" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FutureSection;
