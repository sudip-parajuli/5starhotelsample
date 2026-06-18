"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Compass, Wind, Sparkles } from "lucide-react";

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  
  // Parallax scroll effect for hero background
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const heroBgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="bg-luxury-black text-luxury-ivory overflow-hidden">
      
      {/* 1. Hero Section */}
      <section 
        ref={heroRef}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden"
      >
        {/* Parallax Background Image */}
        <motion.div 
          style={{ y: heroBgY }}
          className="absolute inset-0 w-full h-[120%] -top-[10%]"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-luxury-black/30 to-luxury-black z-10" />
          <Image
            src="/images/hero_sunkoshi.png"
            alt="Sunkoshi Oasis Resort"
            fill
            priority
            className="object-cover"
          />
        </motion.div>

        {/* Hero Text */}
        <motion.div 
          style={{ y: heroTextY }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 text-center px-6 max-w-4xl flex flex-col items-center"
        >
          <span className="text-[10px] tracking-[0.5em] text-luxury-gold font-sans mb-6 uppercase">
            A sanctuary of quiet luxury
          </span>
          <h1 className="font-serif text-5xl md:text-8xl tracking-wide text-luxury-ivory leading-none mb-6">
            Sunkoshi Oasis
          </h1>
          <p className="text-xs md:text-sm tracking-[0.2em] font-sans text-luxury-stone/80 max-w-2xl leading-relaxed mb-10">
            NESTLED IN THE GREEN HIMALAYAN FOOTHILLS ALONG THE SACRED SUNKOSHI RIVER
          </p>
          <Link
            href="/reserve"
            className="px-8 py-3.5 border border-luxury-gold/30 hover:border-luxury-gold bg-luxury-black/40 hover:bg-luxury-gold text-luxury-ivory hover:text-luxury-black text-xs tracking-[0.25em] font-sans font-medium transition-all duration-500"
          >
            DISCOVER THE ESCAPE
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center opacity-65">
          <span className="text-[9px] tracking-[0.3em] font-sans text-luxury-stone/60 mb-2">SCROLL TO EXPLORE</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-luxury-gold/80 to-transparent" />
        </div>
      </section>

      {/* 2. Welcome / Positioning Section */}
      <section className="py-24 md:py-36 bg-luxury-black border-y border-luxury-gold/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2 }}
            className="flex justify-center mb-8"
          >
            <Star className="text-luxury-gold stroke-[1px]" size={20} />
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="font-serif text-3xl md:text-5xl text-luxury-ivory leading-snug mb-8 font-light"
          >
            &ldquo;In the rushing waters of the Sunkoshi, find a stillness you forgot existed.&rdquo;
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="text-sm md:text-base font-sans text-luxury-stone/75 leading-relaxed max-w-2xl mx-auto"
          >
            Leaving the noise of the city behind, Sunkoshi Oasis invites you to experience 5-star comfort deeply rooted in nature. Built with native river stones and local timber, our lodge is a seamless extension of the Sindhuli landscape, offering luxury that does not demand attention, but rather commands appreciation.
          </motion.p>
        </div>
      </section>

      {/* 3. Signature Rooms Preview */}
      <section className="py-24 md:py-36 bg-luxury-charcoal">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">Refined Sanctuary</span>
              <h2 className="font-serif text-3xl md:text-5xl text-luxury-ivory mt-2 font-light">Rooms & Suites</h2>
            </div>
            <Link 
              href="/rooms" 
              className="group flex items-center space-x-2 text-xs tracking-widest font-sans text-luxury-gold hover:text-luxury-ivory transition-colors mt-4 md:mt-0"
            >
              <span>VIEW ALL ACCOMMODATIONS</span>
              <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Room 1 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="group flex flex-col bg-luxury-black border border-luxury-gold/5 overflow-hidden"
            >
              <div className="relative h-96 w-full overflow-hidden">
                <Image
                  src="/images/room_luxury.png"
                  alt="River View Suite"
                  fill
                  className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-750" />
              </div>
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl text-luxury-ivory">River View Suite</h3>
                    <span className="text-xs font-sans text-luxury-gold">From $350 / Night</span>
                  </div>
                  <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed mb-6">
                    Wake up to the gentle roar of the Sunkoshi. Features a private river-facing terrace, stone-wrapped bathroom, and king size linen bed.
                  </p>
                </div>
                <div className="border-t border-luxury-gold/10 pt-6 flex items-center justify-between text-[10px] tracking-widest font-sans text-luxury-stone/50">
                  <span>95 SQ.M. / SLEEPS 2</span>
                  <Link href="/reserve" className="text-luxury-gold hover:text-luxury-ivory transition-colors">BOOK NOW</Link>
                </div>
              </div>
            </motion.div>

            {/* Room 2 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="group flex flex-col bg-luxury-black border border-luxury-gold/5 overflow-hidden"
            >
              <div className="relative h-96 w-full overflow-hidden">
                <Image
                  src="/images/room_luxury.png"
                  alt="Valley Villa"
                  fill
                  className="object-cover grayscale-[30%] hover:grayscale-0 transition-transform duration-[1.5s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-750" />
              </div>
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl text-luxury-ivory">Valley Premium Villa</h3>
                    <span className="text-xs font-sans text-luxury-gold">From $550 / Night</span>
                  </div>
                  <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed mb-6">
                    A multi-level private sanctuary featuring panoramic views of the Sindhuli valley, outdoor plunge pool, and local artwork accents.
                  </p>
                </div>
                <div className="border-t border-luxury-gold/10 pt-6 flex items-center justify-between text-[10px] tracking-widest font-sans text-luxury-stone/50">
                  <span>140 SQ.M. / SLEEPS 3</span>
                  <Link href="/reserve" className="text-luxury-gold hover:text-luxury-ivory transition-colors">BOOK NOW</Link>
                </div>
              </div>
            </motion.div>

            {/* Room 3 */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="group flex flex-col bg-luxury-black border border-luxury-gold/5 overflow-hidden"
            >
              <div className="relative h-96 w-full overflow-hidden">
                <Image
                  src="/images/room_luxury.png"
                  alt="Oasis Deluxe Room"
                  fill
                  className="object-cover saturate-[85%] transition-transform duration-[1.5s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-750" />
              </div>
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl text-luxury-ivory">Oasis Deluxe Room</h3>
                    <span className="text-xs font-sans text-luxury-gold">From $250 / Night</span>
                  </div>
                  <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed mb-6">
                    A thoughtfully designed room featuring warm timber details, garden view patio, and curated local tea selections.
                  </p>
                </div>
                <div className="border-t border-luxury-gold/10 pt-6 flex items-center justify-between text-[10px] tracking-widest font-sans text-luxury-stone/50">
                  <span>60 SQ.M. / SLEEPS 2</span>
                  <Link href="/reserve" className="text-luxury-gold hover:text-luxury-ivory transition-colors">BOOK NOW</Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Dining Preview */}
      <section className="py-24 md:py-36 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Text Column */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="flex flex-col space-y-6"
            >
              <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">Culinary Heritage</span>
              <h2 className="font-serif text-3xl md:text-5xl text-luxury-ivory font-light leading-tight">
                Riverside Dining & Local Alchemy
              </h2>
              <p className="text-sm font-sans text-luxury-stone/80 leading-relaxed">
                At Sunkoshi Oasis, we believe food is a connection to the land. Our open-air dining pavilion overlooking the Sunkoshi River serves organic local fusion dishes, sourced from nearby Sindhuli farms and curated by top Nepalese chefs.
              </p>
              <p className="text-xs font-sans text-luxury-stone/60 italic">
                Enjoy fresh mountain fish, locally grown millet preparations, and curated cocktails infused with Himalayan wild honey.
              </p>
              <div className="pt-6">
                <Link
                  href="/dining"
                  className="px-8 py-3.5 bg-luxury-gold hover:bg-luxury-goldHover text-luxury-black text-xs tracking-widest font-sans font-medium transition-all duration-300 inline-block"
                >
                  DISCOVER THE MENUS
                </Link>
              </div>
            </motion.div>

            {/* Image Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="relative h-[500px] w-full border border-luxury-gold/10 overflow-hidden"
            >
              <Image
                src="/images/dining_luxury.png"
                alt="Riverside Luxury Dining"
                fill
                className="object-cover"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* 5. Experiences Strip */}
      <section className="py-24 md:py-36 bg-luxury-charcoal">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">Curated Journeys</span>
            <h2 className="font-serif text-3xl md:text-5xl text-luxury-ivory mt-2 font-light">Experiences</h2>
            <p className="text-xs md:text-sm font-sans text-luxury-stone/60 mt-4 leading-relaxed tracking-wide">
              DISCOVER SINDHULI&apos;S WILD HEART AND SERENE SOUL THROUGH OUR SPECIALIZED ACTIVITIES
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Experience 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="group relative h-96 overflow-hidden border border-luxury-gold/5 flex flex-col justify-end p-8"
            >
              <Image
                src="/images/spa_luxury.png"
                alt="Riverstone Spa Wellness"
                fill
                className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent z-10" />
              <div className="relative z-20 flex flex-col space-y-3">
                <Wind className="text-luxury-gold" size={24} />
                <h3 className="font-serif text-xl text-luxury-ivory">Riverstone Spa</h3>
                <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed">
                  Himalayan hot stone therapies, organic herbal wraps, and sound bathing sessions on the river bank.
                </p>
              </div>
            </motion.div>

            {/* Experience 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="group relative h-96 overflow-hidden border border-luxury-gold/5 flex flex-col justify-end p-8"
            >
              <Image
                src="/images/hero_sunkoshi.png"
                alt="Valley Rafting & Treks"
                fill
                className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent z-10" />
              <div className="relative z-20 flex flex-col space-y-3">
                <Compass className="text-luxury-gold" size={24} />
                <h3 className="font-serif text-xl text-luxury-ivory">White Water Rafting</h3>
                <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed">
                  Curated premium rafting journeys on the Sunkoshi, suited for both thrill seekers and peaceful drifters.
                </p>
              </div>
            </motion.div>

            {/* Experience 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 }}
              className="group relative h-96 overflow-hidden border border-luxury-gold/5 flex flex-col justify-end p-8"
            >
              <Image
                src="/images/dining_luxury.png"
                alt="Riverside Lounge & Campfire"
                fill
                className="object-cover transition-transform duration-[1.5s] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent z-10" />
              <div className="relative z-20 flex flex-col space-y-3">
                <Sparkles className="text-luxury-gold" size={24} />
                <h3 className="font-serif text-xl text-luxury-ivory">Starlit Lounge</h3>
                <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed">
                  Exclusive nighttime lounge by our open river fire-pits, featuring organic teas and local acoustic melodies.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/experiences"
              className="text-xs font-sans tracking-widest text-luxury-gold hover:text-luxury-ivory transition-colors border-b border-luxury-gold/30 hover:border-luxury-ivory pb-1 inline-block"
            >
              EXPLORE ALL EXPERIENCES
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Meetings & Events Banner */}
      <section className="py-24 bg-luxury-black border-t border-luxury-gold/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">Elevated Celebrations</span>
          <h2 className="font-serif text-3xl md:text-4xl text-luxury-ivory mt-3 mb-6 font-light">Meetings, Events & Sacred Unions</h2>
          <p className="text-xs md:text-sm font-sans text-luxury-stone/70 max-w-xl mx-auto leading-relaxed mb-8">
            From intimate corporate retreats to scenic riverside destination weddings, our bespoke event layouts are tailored to merge high-end service with organic wilderness.
          </p>
          <Link
            href="/reserve?interest=events"
            className="px-6 py-3 border border-luxury-stone/20 hover:border-luxury-gold text-luxury-ivory text-xs tracking-widest font-sans transition-all duration-300"
          >
            INQUIRE ABOUT EVENTS
          </Link>
        </div>
      </section>

      {/* 7. Reserve CTA Band */}
      <section className="relative py-28 w-full bg-luxury-black border-t border-luxury-gold/10 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/images/hero_sunkoshi.png"
            alt="Sunkoshi Valley background"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-6xl text-luxury-ivory mb-6 font-light">Begin Your Journey</h2>
          <p className="text-xs md:text-sm tracking-widest font-sans text-luxury-stone mb-10 leading-relaxed">
            ESCAPE TO A RIVER RESERVOIR OF ABSOLUTE LUXURY AND TRANQUILITY.
          </p>
          <Link
            href="/reserve"
            className="px-10 py-4 bg-luxury-gold hover:bg-luxury-goldHover text-luxury-black font-sans font-medium text-xs tracking-widest transition-all duration-300 hover:tracking-[0.2em]"
          >
            RESERVE A SUITE
          </Link>
        </div>
      </section>

    </div>
  );
}
