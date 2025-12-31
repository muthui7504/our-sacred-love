import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cross, Heart } from "lucide-react";
import faithBg from "@/assets/faith-bg.jpg";

const FaithSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
    >
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${faithBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/70 via-cream/50 to-ivory/70" />
      </div>

      {/* Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-glow" />

      <div className="container max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center justify-center mb-8"
          >
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold/30 to-primary/20 flex items-center justify-center shadow-glow">
                <Cross className="w-8 h-8 text-gold" />
              </div>
              <Heart className="absolute -bottom-1 -right-1 w-6 h-6 text-primary fill-primary/50 animate-heart" />
            </div>
          </motion.div>

          {/* Header */}
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-body">
            Our Foundation
          </span>
          <h2 className="text-4xl md:text-5xl font-script italic text-foreground mt-4 mb-12">
            Faith & Gratitude
          </h2>

          {/* Prayer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-romantic border border-primary/10 mb-12"
          >
            <p className="text-xl md:text-2xl font-script italic text-foreground leading-relaxed mb-6">
              "Lord, I thank You for this beautiful soul You have placed in my life.
              Thank You for her love, her faith, and her heart that reflects Your grace.
              Continue to guide us as we walk this journey together, always keeping You at the center.
              Bless her abundantly, Lord, for she is a blessing to me."
            </p>
            <p className="text-muted-foreground font-body text-lg">
              — A Prayer of Gratitude
            </p>
          </motion.div>

          {/* Bible Verse */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <div className="absolute -left-4 top-0 text-6xl text-gold/20 font-script">"</div>
              <p className="text-xl md:text-2xl font-body text-foreground leading-relaxed italic pl-8">
                Love is patient, love is kind. It does not envy, it does not boast, it is not proud.
                It does not dishonor others, it is not self-seeking, it is not easily angered,
                it keeps no record of wrongs. Love does not delight in evil but rejoices with the truth.
                It always protects, always trusts, always hopes, always perseveres.
              </p>
              <div className="absolute -right-4 bottom-0 text-6xl text-gold/20 font-script">"</div>
            </div>
            <p className="text-gold font-script text-xl mt-6">
              — 1 Corinthians 13:4-7
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FaithSection;
