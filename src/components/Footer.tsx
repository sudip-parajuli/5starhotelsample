import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-luxury-black border-t border-luxury-gold/10 pt-16 pb-8 text-luxury-stone">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand Column */}
        <div className="flex flex-col space-y-4">
          <span className="font-serif text-xl tracking-[0.2em] text-luxury-ivory">
            SUNKOSHI OASIS
          </span>
          <p className="text-xs font-sans leading-relaxed text-luxury-stone/60">
            A sanctuary of quiet luxury situated on the banks of the Sunkoshi River, Sindhuli. Designed to blend harmoniously with the Himalayan foothills.
          </p>
        </div>

        {/* Navigation Column */}
        <div className="flex flex-col space-y-3">
          <span className="text-xs font-sans tracking-widest text-luxury-gold">EXPLORE</span>
          <Link href="/" className="text-xs font-sans hover:text-luxury-gold transition-colors">HOME</Link>
          <Link href="/rooms" className="text-xs font-sans hover:text-luxury-gold transition-colors">ROOMS & SUITES</Link>
          <Link href="/dining" className="text-xs font-sans hover:text-luxury-gold transition-colors">DINING</Link>
          <Link href="/experiences" className="text-xs font-sans hover:text-luxury-gold transition-colors">EXPERIENCES</Link>
        </div>

        {/* Contact Column */}
        <div className="flex flex-col space-y-3">
          <span className="text-xs font-sans tracking-widest text-luxury-gold">CONNECT</span>
          <p className="text-xs font-sans leading-relaxed">
            Sunkoshi River Valley,<br />
            Sindhuli, Nepal
          </p>
          <p className="text-xs font-sans">
            T: +977-1-4422330<br />
            E: info@sunkoshioasis.com
          </p>
        </div>

        {/* Social / Editorial Column */}
        <div className="flex flex-col space-y-3">
          <span className="text-xs font-sans tracking-widest text-luxury-gold">JOURNAL</span>
          <Link href="#" className="text-xs font-sans hover:text-luxury-gold transition-colors">INSTAGRAM</Link>
          <Link href="#" className="text-xs font-sans hover:text-luxury-gold transition-colors">FACEBOOK</Link>
          <Link href="#" className="text-xs font-sans hover:text-luxury-gold transition-colors">THE JOURNAL</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-luxury-gold/5 flex flex-col md:flex-row items-center justify-between text-[10px] tracking-widest font-sans text-luxury-stone/40">
        <p>&copy; {new Date().getFullYear()} SUNKOSHI OASIS. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="#" className="hover:text-luxury-gold transition-colors">PRIVACY POLICY</Link>
          <Link href="#" className="hover:text-luxury-gold transition-colors">TERMS & CONDITIONS</Link>
        </div>
      </div>
    </footer>
  );
}
