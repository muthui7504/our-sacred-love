import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Sparkles, Sun, Smile, Cross, Crown } from "lucide-react";

interface TraitCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const TraitCard = ({ icon, title, description, index }: TraitCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group"
    >
      <div className="relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-romantic transition-all duration-500 border border-primary/10 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Icon */}
        <div className="relative mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <div className="text-primary group-hover:text-gold transition-colors duration-300">
              {icon}
            </div>
          </div>
        </div>

        {/* Content */}
        <h3 className="text-xl font-script text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-muted-foreground font-body leading-relaxed">
          {description}
        </p>

        {/* Decorative Line */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-3/4 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent transition-all duration-500" />
      </div>
    </motion.div>
  );
};

const LoveAboutYouSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const traits = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Your Kindness",
      description: "The way you care for others with such genuine warmth and compassion makes the world brighter. Your heart is a gift to everyone you meet.",
    },
    {
      icon: <Cross className="w-6 h-6" />,
      title: "Your Faith",
      description: "Your unwavering trust in God inspires me every day. Watching you walk in faith strengthens my own spiritual journey.",
    },
    {
      icon: <Crown className="w-6 h-6" />,
      title: "Your Strength",
      description: "Through every trial, you stand firm with grace. Your resilience and courage remind me what true strength looks like.",
    },
    {
      icon: <Smile className="w-6 h-6" />,
      title: "Your Laughter",
      description: "That beautiful laugh of yours is my favorite sound in the world. It fills every room with joy and my heart with gratitude.",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Your Spirit",
      description: "The way you approach life with wonder and enthusiasm is contagious. You make ordinary moments feel extraordinary.",
    },
    {
      icon: <Sun className="w-6 h-6" />,
      title: "Your Love",
      description: "The way you love — deeply, purely, intentionally — teaches me every day how to be a better person and partner.",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-romantic relative overflow-hidden">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          >
            <Heart className="w-4 h-4 text-primary/30" />
          </motion.div>
        ))}
      </div>

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-body">
            Celebrating You
          </span>
          <h2 className="text-4xl md:text-5xl font-script italic text-foreground mt-4">
            What I Love About You
          </h2>
          <p className="text-muted-foreground font-body mt-4 max-w-lg mx-auto">
            There are countless reasons why my heart chose you, and here are just a few.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Traits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {traits.map((trait, index) => (
            <TraitCard key={index} {...trait} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveAboutYouSection;
