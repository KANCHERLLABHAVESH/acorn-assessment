import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Trophy, Zap, MapPin } from "lucide-react";
import { heroAsset } from "@/lib/mockData";
import { useData } from "@/lib/data-provider";
import CourtCard from "@/components/court-card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { courts } = useData();
  const featuredCourts = courts.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroAsset}
            alt="Badminton Smash"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <Badge variant="outline" className="mb-6 text-white border-white/30 px-4 py-1 text-sm tracking-widest bg-black/20 backdrop-blur-md">
              PREMIER BADMINTON CLUB
            </Badge>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-none mb-6 text-white tracking-tighter">
              SMASH <span className="text-primary text-stroke-white">HARDER</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto leading-relaxed">
              Experience the best courts in town. Synthetic turf, pro lighting, and seamless booking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/courts">
                <Button size="lg" className="text-lg px-10 h-16 rounded-full font-bold tracking-wide shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all hover:scale-105">
                  BOOK A COURT
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats/Features */}
      <section className="py-12 border-b bg-muted/20">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-primary mb-1">12</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Indoor Courts</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-primary mb-1">4</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Outdoor Courts</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Access</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-primary mb-1">PRO</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Coaching</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courts */}
      <section className="py-24">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-display font-bold mb-3 uppercase">Top Rated Courts</h2>
              <p className="text-muted-foreground">Book the most popular badminton arenas near you</p>
            </div>
            <Link href="/courts">
              <Button variant="outline" className="group">
                View All Courts 
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourts.map((court) => (
              <CourtCard key={court.id} court={court} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-black/10 -skew-x-12 translate-x-1/4" />
        <div className="container relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">NEED A COACH?</h2>
            <p className="text-primary-foreground/90 text-lg max-w-lg">
              Level up your game with our certified badminton professionals. Personalized training sessions available with your booking.
            </p>
          </div>
          <Link href="/courts">
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-bold">
              Find a Coach
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
