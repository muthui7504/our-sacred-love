import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Heart, Calendar, MapPin } from "lucide-react";
import portrait1 from "@/assets/smile.jpeg";
import portrait2 from "@/assets/peaace.jpeg";
import portrait3 from "@/assets/brighter2.jpeg";
import memory1 from "@/assets/first.jpg";
import memory2 from "@/assets/growing.jpeg";
import memory3 from "@/assets/brigter.jpeg";
import coupleSunset from "@/assets/time.jpeg";

interface Memory {
  image: string;
  caption: string;
  date?: string;
  location?: string;
}

const memories: Memory[] = [
  {
    image: portrait1,
    caption: "The smile that always feels like home.",
    date: "Forever",
    location: "In my heart",
  },
  {
    image: memory1,
    caption: "A moment I'll forever thank God for.",
    date: "Our Beginning",
    location: "Where love bloomed",
  },
  {
    image: portrait2,
    caption: "My peace, my calm, my everything.",
    date: "Every day",
    location: "By my side",
  },
  {
    image: memory2,
    caption: "Growing together, always.",
    date: "Graduation rehearsal 2025",
    location: "Our favorite path",
  },
  {
    image: coupleSunset,
    caption: "Captured love, kept in time.",
    date: "November 20 2025",
    location: "tired with rehearsal, ",
  },
  {
    image: portrait3,
    caption: "The one who makes every day brighter.",
    date: "Forever",
    location: "In the garden",
  },
  {
    image: memory3,
    caption: "Dancing through life, together.",
    date: "Forever",
    location: "Wherever love leads",
  },
];

const MemoryCard = ({ memory, index }: { memory: Memory; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative group ${
        index === 0 ? "md:col-span-2 md:row-span-2" : ""
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-2xl shadow-soft hover:shadow-romantic transition-all duration-500">
        <motion.img
          src={memory.image}
          alt={memory.caption}
          className={`w-full object-cover transition-transform duration-700 ${
            index === 0 ? "h-[400px] md:h-[500px]" : "h-64 md:h-72"
          }`}
          animate={{ scale: isHovered ? 1.05 : 1 }}
        />

        {/* Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent"
          animate={{ opacity: isHovered ? 1 : 0.6 }}
          transition={{ duration: 0.3 }}
        />

        {/* Heart Icon */}
        <motion.div
          className="absolute top-4 right-4"
          animate={{ scale: isHovered ? 1.2 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <Heart
            className={`w-6 h-6 transition-all duration-300 ${
              isHovered ? "text-primary fill-primary" : "text-ivory/80"
            }`}
          />
        </motion.div>

        {/* Caption */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <motion.div
            animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-ivory font-script italic text-lg md:text-xl mb-2">
              "{memory.caption}"
            </p>
            <div className="flex items-center gap-4 text-ivory/70 text-sm font-body">
              {memory.date && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {memory.date}
                </span>
              )}
              {memory.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {memory.location}
                </span>
              )}
            </div>
          </motion.div>
        </div>

        {/* Decorative Corner */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold/30 rounded-tl-2xl" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold/30 rounded-br-2xl" />
      </div>
    </motion.div>
  );
};

const MemoriesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-cream relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-body">
            Treasured Moments
          </span>
          <h2 className="text-4xl md:text-5xl font-script italic text-foreground mt-4">
            Memories of You
          </h2>
          <p className="text-muted-foreground font-body mt-4 max-w-lg mx-auto">
            Each photograph holds a piece of our story — moments frozen in time, forever treasured.
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {memories.map((memory, index) => (
            <MemoryCard key={index} memory={memory} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoriesSection;
