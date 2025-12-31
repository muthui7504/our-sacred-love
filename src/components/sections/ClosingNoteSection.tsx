import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Cross, Sparkles } from "lucide-react";

const ClosingNoteSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-romantic relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-cream to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cream to-transparent" />
        
        {/* Floating Hearts */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 15}%`,
              bottom: `${10 + (i % 2) * 10}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          >
            <Heart className="w-4 h-4 text-primary/30 fill-primary/20" />
          </motion.div>
        ))}
      </div>

      <div className="container max-w-3xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Header Icons */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <Heart className="w-6 h-6 text-primary fill-primary/50" />
            <Cross className="w-6 h-6 text-gold" />
            <Heart className="w-6 h-6 text-primary fill-primary/50" />
          </motion.div>

          <span className="text-gold uppercase tracking-[0.3em] text-sm font-body">
            From My Heart to Yours
          </span>
          <h2 className="text-4xl md:text-5xl font-script italic text-foreground mt-4 mb-12">
            My Love Letter to You
          </h2>
        </motion.div>

        {/* Letter Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-card rounded-3xl p-8 md:p-12 shadow-romantic border border-primary/10 relative"
        >
          {/* Decorative Corner Flourishes */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold/30 rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/30 rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-gold/30 rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold/30 rounded-br-lg" />

          <div className="space-y-6 text-lg md:text-xl font-body text-foreground leading-relaxed">
            <p className="font-script text-2xl text-primary">My Dearest Love,</p>
            
            <p>
              As I write this, my heart overflows with gratitude — for you, for us, for the journey God has woven together for our lives.
            </p>
            
            <p>
              You are my answered prayer, my beautiful surprise, my daily reminder of God's faithfulness. In your eyes, I see love in its purest form. In your heart, I find a home I never knew I was searching for.
            </p>
            
            <p>
              Every memory we've created together is a treasure I keep close. Every laugh we've shared echoes in my heart. Every challenge we've faced has only drawn us nearer — to each other, and to Him.
            </p>
            
            <p>
              You inspire me to love deeper, to pray harder, to dream bigger. You are not just my love — you are my blessing, my partner in faith, my forever person.
            </p>
            
            <p>
              As we step into this new year together, I carry with me the hope of all the beautiful moments yet to come. I am so grateful that God chose you to walk this life with me.
            </p>
            
            <p className="pt-4">
              <span className="font-script text-2xl text-primary italic">
                Happy New Year, my love.
              </span>
            </p>
            
            <p className="text-muted-foreground">
              I thank God for you — yesterday, today, and always.
            </p>

            <div className="pt-6 flex items-center gap-2">
              <span className="font-script text-xl text-foreground">Forever Yours,</span>
              <Heart className="w-4 h-4 text-primary fill-primary animate-heart" />
            </div>
          </div>
        </motion.div>

        {/* Final Flourish */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="flex items-center justify-center gap-3">
            <Sparkles className="w-5 h-5 text-gold" />
            <p className="font-script text-xl italic text-muted-foreground">
              Made with love & faith
            </p>
            <Sparkles className="w-5 h-5 text-gold" />
          </div>
          <p className="text-sm text-muted-foreground mt-4 font-body">
            {new Date().getFullYear()} — A Digital Love Letter
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ClosingNoteSection;
