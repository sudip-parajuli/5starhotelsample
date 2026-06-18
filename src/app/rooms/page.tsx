"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Square, User } from "lucide-react";

const ROOMS = [
  {
    id: "river-view-suite",
    name: "River View Suite",
    price: "$350",
    size: "95 SQ.M.",
    sleeps: "2 Guests",
    view: "Sunkoshi River & Foothills",
    image: "/images/room_luxury.png",
    description:
      "Positioned directly on the edge of the river bank, the River View Suite offers uninterrupted views of the Sunkoshi river. Wake up to the natural flow of the water and watch the morning mist rise over the foothills from your private teak deck.",
    amenities: [
      "Private riverfront deck",
      "Handcrafted stone soaking tub",
      "Organic hemp linens & robes",
      "In-room premium tea bar",
      "Wood-burning fireplace",
      "High-speed starlink access",
    ],
  },
  {
    id: "valley-villa",
    name: "Valley Premium Villa",
    price: "$550",
    size: "140 SQ.M.",
    sleeps: "3 Guests",
    view: "Sindhuli Valley & Terraces",
    image: "/images/room_luxury.png",
    description:
      "A secluded multi-level villa situated on the higher slopes of the property. The Valley Villa offers sweeping panoramic views of Sindhuli's terraced hillsides. Features a private outdoor heated plunge pool and personal villa host service.",
    amenities: [
      "Private outdoor plunge pool",
      "Dedicated villa host (butler)",
      "Outdoor rain shower",
      "Fully stocked organic cellar",
      "Private meditation pavilion",
      "Floor-to-ceiling glass walls",
    ],
  },
  {
    id: "oasis-room",
    name: "Oasis Deluxe Room",
    price: "$250",
    size: "60 SQ.M.",
    sleeps: "2 Guests",
    view: "Resort Botanical Gardens",
    image: "/images/room_luxury.png",
    description:
      "Surrounded by our organic gardens and local flora, the Oasis Deluxe Room is a cozy yet elegant sanctuary. Designed with rich local timber and warm lighting, it provides a peaceful enclave to unwind after a day of valley trekking.",
    amenities: [
      "Garden terrace with daybed",
      "Himalayan salt vapor diffuser",
      "Custom local timber furniture",
      "Spacious rainfall shower",
      "Organic cotton bedding",
      "Selection of herbal teas",
    ],
  },
  {
    id: "presidential-suite",
    name: "Himalayan Presidential Suite",
    price: "$950",
    size: "220 SQ.M.",
    sleeps: "4 Guests",
    view: "360° River & Mountain Panorama",
    image: "/images/room_luxury.png",
    description:
      "The pinnacle of accommodation at Sunkoshi Oasis. Positioned at the highest point of the lodge, the Presidential Suite features expansive living areas, two grand bedrooms, a private infinity pool extending towards the river valley, and private chef service.",
    amenities: [
      "Private infinity pool",
      "Two master bedrooms with private decks",
      "Private chef and server on-call",
      "Grand living room with stone hearth",
      "In-suite wellness/massage room",
      "Exclusive airport helicopter transfer access",
    ],
  },
];

export default function RoomsPage() {
  return (
    <div className="bg-luxury-black text-luxury-ivory min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">
            Sunkoshi Sanctuary
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-luxury-ivory mt-4 mb-6 font-light leading-tight">
            Accommodations
          </h1>
          <p className="text-sm font-sans text-luxury-stone/85 leading-relaxed">
            Our rooms and suites are designed with a philosophy of &quot;quiet luxury&quot; &mdash; using native river stone, local sustainable timber, and handcrafted textures. Each room serves as an elegant frame for the striking Himalayan river landscape outside.
          </p>
        </div>

        {/* Rooms List */}
        <div className="space-y-32">
          {ROOMS.map((room, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
              >
                {/* Image Block */}
                <div
                  className={`lg:col-span-7 relative h-[450px] w-full overflow-hidden border border-luxury-gold/5 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-[2s] hover:scale-105"
                  />
                  <div className="absolute top-6 left-6 z-20 bg-luxury-black/80 border border-luxury-gold/20 px-4 py-2">
                    <span className="text-xs font-sans text-luxury-gold tracking-widest">
                      {room.price} / NIGHT
                    </span>
                  </div>
                </div>

                {/* Content Block */}
                <div
                  className={`lg:col-span-5 flex flex-col space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <h2 className="font-serif text-3xl text-luxury-ivory font-light">
                    {room.name}
                  </h2>
                  <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed">
                    {room.description}
                  </p>

                  {/* Room Specs */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-luxury-gold/10 text-[10px] tracking-widest font-sans text-luxury-stone/50">
                    <div className="flex items-center space-x-2">
                      <Square size={12} className="text-luxury-gold" />
                      <span>{room.size}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User size={12} className="text-luxury-gold" />
                      <span>{room.sleeps}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Eye size={12} className="text-luxury-gold" />
                      <span>RIVER VIEW</span>
                    </div>
                  </div>

                  {/* Amenities list */}
                  <div>
                    <h4 className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase mb-3">
                      Suite Features
                    </h4>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                      {room.amenities.map((amenity, i) => (
                        <div key={i} className="flex items-center space-x-2 text-[11px] font-sans text-luxury-stone/80">
                          <div className="w-1 h-1 bg-luxury-gold rounded-full" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      href={`/reserve?room=${room.id}`}
                      className="px-8 py-3.5 bg-luxury-gold hover:bg-luxury-goldHover text-luxury-black text-xs tracking-widest font-sans font-medium transition-all duration-300 inline-block hover:tracking-[0.2em]"
                    >
                      REQUEST RESERVATION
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
