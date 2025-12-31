import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import coupleSunset from "@/assets/couple-sunset.jpg";
import memory1 from "@/assets/memory-1.jpg";

const OurStorySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const storyParts = [
    {
      title: "The Beginning",
      content: "From the moment our paths crossed, I knew God had something special in store. What started as a chance encounter became the greatest blessing of my life. Your smile lit up my world in ways I never knew possible.",
      image: coupleSunset,
    },
    {
      title: "Growing Together",
      content: "Through every challenge and every joy, we've grown stronger together. Your faith inspires me daily, and your love makes me want to be a better person. In you, I found not just a partner, but a soulmate who walks with me in faith.",
      image: memory1,
    },
    {
      title: "God's Perfect Timing",
      content: "Looking back, I see God's hand in every step of our journey. The lessons learned, the laughter shared, the tears wiped away — all of it has brought us closer to each other and closer to Him. This love story is His masterpiece.",
      image: null,
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-soft relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-body">How It All Began</span>
          <h2 className="text-4xl md:text-5xl font-script italic text-foreground mt-4">
            Our Story
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Story Content */}
        <div className="space-y-24">
          {storyParts.map((part, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.2 }}
              className={`flex flex-col ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } gap-8 md:gap-12 items-center`}
            >
              {part.image && (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="w-full md:w-1/2"
                >
                  <div className="relative group">
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl transform rotate-3 transition-transform group-hover:rotate-6" />
                    <img
                      src={part.image}
                      alt={part.title}
                      className="relative rounded-2xl shadow-romantic w-full h-64 md:h-80 object-cover"
                    />
                    <div className="absolute inset-0 rounded-2xl ring-1 ring-primary/10" />
                  </div>
                </motion.div>
              )}

              <div className={`w-full ${part.image ? "md:w-1/2" : "text-center max-w-2xl mx-auto"}`}>
                <h3 className="text-2xl md:text-3xl font-script text-primary mb-4">
                  {part.title}
                </h3>
                <p className="text-lg text-muted-foreground font-body leading-relaxed">
                  {part.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
