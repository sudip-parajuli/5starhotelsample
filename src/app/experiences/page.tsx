"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, Sparkles, Wind, Eye } from "lucide-react";

const EXPERIENCES = [
  {
    id: "riverstone-spa",
    name: "Riverstone Spa & Wellness",
    subtitle: "SANCTUARY OF SOUND & STONE",
    image: "/images/spa_luxury.png",
    icon: Wind,
    description:
      "Our wellness sanctuary combines traditional Tibetan medicinal herbs with heated stones selected from the shores of the Sunkoshi. Featuring open-air massage decks, wood-fired saunas, and custom sound meditation sessions.",
    highlights: ["Heated riverstone massages", "Himalayan herb wraps", "Sound baths & sound healing", "Morning riverside yoga"],
  },
  {
    id: "river-rafting",
    name: "Rafting & Drift Journeys",
    subtitle: "WHITEWATER AND RIVERSIDE LUNCH",
    image: "/images/hero_sunkoshi.png",
    icon: Compass,
    description:
      "Known as one of the premier rafting rivers in the world, the Sunkoshi offers both exciting rapids and tranquil stretches. Our private guided trips cater to all comfort levels, culminating in an exclusive gourmet picnic on a private white sand bend.",
    highlights: ["Certified expedition guides", "Premium grade rafts & safety gear", "Gourmet shore lunches", "Sunset champagne toasts"],
  },
  {
    id: "valley-trekking",
    name: "Himalayan Valley Trekking",
    subtitle: "PANORAMIC PATHWAYS & WALKS",
    image: "/images/hero_sunkoshi.png",
    icon: Eye,
    description:
      "Explore the historic trade routes and terraced hillsides of Sindhuli. Guided by local naturalists, hike through pine forest ridges to find panoramic vantage points showing the snow-capped Himalayan peaks on clear mornings.",
    highlights: ["Experienced local naturalists", "Custom routes (easy to strenuous)", "Gourmet pack-and-go baskets", "Sindhuli Garhi historical tours"],
  },
  {
    id: "starlit-gatherings",
    name: "Riverside Starlit Gatherings",
    subtitle: "CAMPFIRE AND MOUNTAIN MELODIES",
    image: "/images/dining_luxury.png",
    icon: Sparkles,
    description:
      "At dusk, we light stone fire-pits along the river's edge. Meet fellow travelers, enjoy curated local organic teas or locally distilled warm spirits, and listen to acoustic traditional Nepalese strings under a sky untouched by city lights.",
    highlights: ["Stone fire-pits by the river", "Curated warm craft spirits", "Traditional Sarangi acoustic sets", "Stargazing telescopes"],
  },
];

export default function ExperiencesPage() {
  return (
    <div className="bg-luxury-black text-luxury-ivory min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">
            Curated Journeys
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-luxury-ivory mt-4 mb-6 font-light leading-tight">
            Guest Experiences
          </h1>
          <p className="text-sm font-sans text-luxury-stone/85 leading-relaxed">
            At Sunkoshi Oasis, we aim to bridge wild nature with quiet luxury. Whether you seek the thrill of rafting on the rapids, the silence of a valley trek, or the healing therapies of our riverside spa, each journey is customized to your pace.
          </p>
        </div>

        {/* Experiences Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {EXPERIENCES.map((exp, index) => {
            const IconComponent = exp.icon;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className="group flex flex-col bg-luxury-charcoal border border-luxury-gold/5 overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-72 w-full overflow-hidden">
                  <Image
                    src={exp.image}
                    alt={exp.name}
                    fill
                    className="object-cover transition-transform duration-[2s] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal via-transparent to-transparent opacity-60" />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <IconComponent className="text-luxury-gold" size={20} />
                      <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">
                        {exp.subtitle}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl text-luxury-ivory font-light group-hover:text-luxury-gold transition-colors">
                      {exp.name}
                    </h2>
                    <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="mt-6 pt-6 border-t border-luxury-gold/10">
                    <div className="grid grid-cols-2 gap-2">
                      {exp.highlights.map((hl, i) => (
                        <div key={i} className="flex items-center space-x-2 text-[10px] font-sans text-luxury-stone/80">
                          <div className="w-1 h-1 bg-luxury-gold rounded-full" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={`/reserve?interest=${exp.id}`}
                      className="text-xs font-sans tracking-widest text-luxury-gold hover:text-luxury-ivory transition-colors flex items-center space-x-1"
                    >
                      <span>INQUIRE & BOOK</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
