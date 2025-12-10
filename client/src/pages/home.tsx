import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Trophy, Clock, ShieldCheck } from "lucide-react";
import { heroAsset, courts } from "@/lib/mockData";
import CourtCard from "@/components/court-card";

export default function Home() {
  const featuredCourts = courts.slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroAsset}
            alt="Sports Facility"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
        </div>

        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-foreground">
              ELEVATE YOUR <br />
              <span className="text-primary">GAME TODAY</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg">
              Premium courts, professional coaches, and world-class equipment. Book your slot in seconds and start playing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/courts">
                <Button size="lg" className="text-lg px-8 h-14">
                  Find a Court <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/admin">
                <Button variant="outline" size="lg" className="text-lg px-8 h-14 bg-background/50 backdrop-blur">
                  Admin Access
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-lg shadow-sm border border-border/50">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                <Trophy className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Pro-Grade Facilities</h3>
              <p className="text-muted-foreground">International standard courts maintained daily for peak performance.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-lg shadow-sm border border-border/50">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Instant Booking</h3>
              <p className="text-muted-foreground">Real-time availability checking and instant confirmation system.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-background rounded-lg shadow-sm border border-border/50">
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Expert Coaching</h3>
              <p className="text-muted-foreground">Book sessions with certified professionals to improve your game.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courts */}
      <section className="py-24">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-2">FEATURED COURTS</h2>
              <p className="text-muted-foreground">Most popular facilities this week</p>
            </div>
            <Link href="/courts">
              <Button variant="ghost">View All Courts <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCourts.map((court) => (
              <CourtCard key={court.id} court={court} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
