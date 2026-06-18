"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, MapPin, Award } from "lucide-react";

export default function DiningPage() {
  return (
    <div className="bg-luxury-black text-luxury-ivory min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">
            Culinary Alchemy
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-luxury-ivory mt-4 mb-6 font-light leading-tight">
            Dining Experience
          </h1>
          <p className="text-sm font-sans text-luxury-stone/85 leading-relaxed">
            Gastronomy at Sunkoshi Oasis is a celebration of local terroir. We work directly with Sindhuli farmers to source organic vegetables, stone-ground grains, and fresh wild honey, transforming traditional Himalayan ingredients into modern culinary masterpieces.
          </p>
        </div>

        {/* Concept 1: The River Pavilion */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32"
        >
          <div className="lg:col-span-7 relative h-[500px] w-full overflow-hidden border border-luxury-gold/5">
            <Image
              src="/images/dining_luxury.png"
              alt="The River Pavilion Fine Dining"
              fill
              className="object-cover transition-transform duration-[2s] hover:scale-105"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col space-y-6">
            <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">Flagship Restaurant</span>
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-ivory font-light">
              The River Pavilion
            </h2>
            <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed">
              Suspended over the rushing currents of the Sunkoshi River, The River Pavilion offers a refined fine-dining experience. Dine under open timber arches as the warm evening breeze carries the scent of the pine forests.
            </p>

            <div className="flex flex-col space-y-3 py-4 border-y border-luxury-gold/10 text-xs font-sans text-luxury-stone/60">
              <div className="flex items-center space-x-3">
                <Clock size={14} className="text-luxury-gold" />
                <span>DINNER: 6:00 PM – 10:30 PM (RESERVATIONS REQUIRED)</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={14} className="text-luxury-gold" />
                <span>RIVERSIDE TERRACE & INDOOR HEARTH</span>
              </div>
              <div className="flex items-center space-x-3">
                <Award size={14} className="text-luxury-gold" />
                <span>FINE FOODS & ORGANIC WINE PAIRINGS</span>
              </div>
            </div>

            {/* Signature Items */}
            <div>
              <h4 className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase mb-4">
                Signature Plates
              </h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h5 className="font-serif text-sm text-luxury-ivory">Grilled Sunkoshi Trout</h5>
                    <span className="text-xs font-sans text-luxury-gold">$32</span>
                  </div>
                  <p className="text-[11px] font-sans text-luxury-stone/60">
                    Freshly caught river trout, slow-grilled over cherrywood, served with wild coriander glaze and roasted mountain potatoes.
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h5 className="font-serif text-sm text-luxury-ivory">Sindhuli Spiced Lamb</h5>
                    <span className="text-xs font-sans text-luxury-gold">$40</span>
                  </div>
                  <p className="text-[11px] font-sans text-luxury-stone/60">
                    Slow-braised local organic lamb shank infused with jimbu (wild allium), served on a bed of native red rice and butter-poached nettles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Concept 2: The Starlit Fire Lounge */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-7 lg:order-2 relative h-[500px] w-full overflow-hidden border border-luxury-gold/5">
            <Image
              src="/images/dining_luxury.png"
              alt="The Starlit Fire Lounge"
              fill
              className="object-cover grayscale-[20%] transition-transform duration-[2s] hover:scale-105"
            />
          </div>

          <div className="lg:col-span-5 lg:order-1 flex flex-col space-y-6">
            <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">Outdoor Fire & Spirits</span>
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-ivory font-light">
              The Starlit Fire Lounge
            </h2>
            <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed">
              As night falls over the valley, gather around the open stone fire pits. The Starlit Lounge provides an informal space for artisanal cocktails, draft craft beers from Kathmandu, and light bites.
            </p>

            <div className="flex flex-col space-y-3 py-4 border-y border-luxury-gold/10 text-xs font-sans text-luxury-stone/60">
              <div className="flex items-center space-x-3">
                <Clock size={14} className="text-luxury-gold" />
                <span>HOURS: 4:00 PM – 11:30 PM (DAILY)</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={14} className="text-luxury-gold" />
                <span>CENTRAL LAWN & RIVERSIDE SHORE</span>
              </div>
              <div className="flex items-center space-x-3">
                <Award size={14} className="text-luxury-gold" />
                <span>CRAFT BEERS, RARE WHISKEY & HERBAL ELIXIRS</span>
              </div>
            </div>

            {/* Signature Items */}
            <div>
              <h4 className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase mb-4">
                Signature Spirits
              </h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h5 className="font-serif text-sm text-luxury-ivory">Sunkoshi Mist</h5>
                    <span className="text-xs font-sans text-luxury-gold">$18</span>
                  </div>
                  <p className="text-[11px] font-sans text-luxury-stone/60">
                    Himalayan gin, local wild honey syrup, fresh lemongrass extract, and sparkling spring water, served over rock ice.
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <h5 className="font-serif text-sm text-luxury-ivory">Rhododendron Sour</h5>
                    <span className="text-xs font-sans text-luxury-gold">$16</span>
                  </div>
                  <p className="text-[11px] font-sans text-luxury-stone/60">
                    Spiced Nepalese rum, fresh lime, home-brewed rhododendron blossom cordial, and organic egg white.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Banner */}
        <div className="mt-32 p-12 border border-luxury-gold/15 text-center max-w-4xl mx-auto bg-luxury-charcoal/30">
          <h3 className="font-serif text-2xl text-luxury-ivory mb-4 font-light">Table Reservations</h3>
          <p className="text-xs font-sans text-luxury-stone/70 max-w-lg mx-auto leading-relaxed mb-6">
            We welcome external guests to our restaurants with prior booking. Due to limited seating at our riverbank terraces, we recommend booking 24 hours in advance.
          </p>
          <Link
            href="/reserve?interest=dining"
            className="px-8 py-3 bg-luxury-gold hover:bg-luxury-goldHover text-luxury-black text-xs tracking-widest font-sans font-medium transition-all duration-300 inline-block hover:tracking-[0.2em]"
          >
            BOOK A TABLE
          </Link>
        </div>

      </div>
    </div>
  );
}
