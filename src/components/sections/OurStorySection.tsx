import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import coupleSunset from "@/assets/first.jpg";
import memory1 from "@/assets/second.jpg";


const OurStorySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const storyParts = [
    {
      title: "The Beginning",
      content: "When I first saw you, it was during an evening revival service in October. I was at the media desk, nikiproject scriptures and worship songs. In the middle of worship, I turned my head and saw you praying. In that quiet moment, your beauty and the peace you carried touched my heart, and I felt something I couldn’t explain.",
      image: coupleSunset,
    },
    {
      title: "Finding You Again",
      content: "After that day, I searched for you, but you were gone. Months passed. Then one Sunday, while I was dancing at the back of the church, I saw you again. Something led me forward to my projection seat. I turned my head, and there you were—the girl my heart never forgot.",
      image: memory1,
    },
    {
      title: "God's Perfect Timing",
      content: "Even then, you slipped away once more. But God wasn’t done. Two weeks later, I got your number, and we began talking. Now here we are, sharing moments, love, and laughter. Looking back, I see it clearly—God was guiding our story, perfectly, gently, and right on time.",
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
