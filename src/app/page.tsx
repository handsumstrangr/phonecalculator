import Link from 'next/link';
import { ArrowRight, Smartphone, DollarSign, Recycle } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          TechTrade
        </div>
        <nav>
          <Link href="/trade-in" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-full font-medium transition-colors">
            Get a Quote
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main>
        <section className="container mx-auto px-4 py-20 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            Turn Your Old Tech <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Into Instant Cash</span>
          </h1>
          <p className="text-slate-400 text-xl md:text-2xl max-w-2xl mb-10">
            The smartest way to upgrade. Get a competitive quote for your device in seconds and recycle responsibly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/trade-in" className="group bg-blue-600 hover:bg-blue-500 text-white text-lg px-8 py-4 rounded-full font-bold transition-all flex items-center gap-2">
              Start Trade-in
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#how-it-works" className="bg-slate-800 hover:bg-slate-700 text-white text-lg px-8 py-4 rounded-full font-bold transition-all">
              How it Works
            </a>
          </div>
        </section>

        {/* Features / How it Works */}
        <section id="how-it-works" className="bg-slate-900 py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Simple, Fast, Secure</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-colors">
                <div className="bg-blue-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-blue-400">
                  <Smartphone className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Select Device</h3>
                <p className="text-slate-400">Find your device model and tell us about its condition to get an instant estimate.</p>
              </div>
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-colors">
                <div className="bg-blue-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-blue-400">
                  <DollarSign className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">2. Get Paid</h3>
                <p className="text-slate-400">Lock in your price quote. We offer competitive rates for all major brands.</p>
              </div>
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500/50 transition-colors">
                <div className="bg-blue-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-blue-400">
                  <Recycle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Eco-Friendly</h3>
                <p className="text-slate-400">We ensure your device is refurbished or recycled responsibly, keeping e-waste out of landfills.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 border-t border-slate-800 text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} TechTrade. All rights reserved.</p>
      </footer>
    </div>
  );
}
