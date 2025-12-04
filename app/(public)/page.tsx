"use client";

import { useData } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import { LocationCard } from "@/components/public/LocationCard";
import {
  Flame,
  Ticket,
  Trophy,
  ArrowRight,
  Sparkles,
  Heart,
  Shield,
  DollarSign,
  Users,
  Target,
  Zap,
  Star,
  ChevronRight,
  Play,
} from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  const { getLocations, getTickets, getWinners } = useData();
  const locations = getLocations();
  const tickets = getTickets();
  const winners = getWinners();

  const activeLocations = locations.filter((loc) => loc.status === "ACTIVE");
  const featuredLocations = activeLocations
    .sort((a, b) => b.currentAmount - a.currentAmount)
    .slice(0, 3);

  const totalRaised = locations.reduce((sum, loc) => sum + loc.currentAmount, 0);

  return (
    <div className="flex flex-col overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0 mesh-gradient" />
        
        {/* Floating orbs */}
        <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-gradient-to-br from-primary/30 to-orange-500/20 blur-3xl animate-float" />
        <div className="absolute bottom-20 right-[10%] w-80 h-80 rounded-full bg-gradient-to-br from-orange-500/20 to-yellow-500/30 blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl animate-float-slow" />
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 animate-fade-in-up">
              <Sparkles className="h-4 w-4" />
              <span>50/50 Raffle Fundraising Platform</span>
              <ChevronRight className="h-4 w-4" />
            </div>
            
            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-fade-in-up stagger-1">
              <span className="block">Support Your</span>
              <span className="block mt-2 gradient-text">Local Heroes</span>
            </h1>
            
            {/* Subheading */}
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up stagger-2">
              Join thousands of supporters helping fire stations get critical equipment. 
              <span className="text-foreground font-medium"> Win 50% of the prize pool</span> while making a real difference.
            </p>
            
            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-3">
              <Link href="/locations">
                <Button size="lg" className="text-lg px-8 h-14 gap-3 shadow-xl shadow-primary/25 animate-pulse-glow group">
                  <Flame className="h-5 w-5" />
                  Browse Campaigns
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 gap-3 glass border-white/10 hover:bg-white/10">
                  <Play className="h-5 w-5" />
                  How It Works
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-8 mt-16 animate-fade-in-up stagger-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm">Secure Payments</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="h-5 w-5 text-yellow-500" />
                <span className="text-sm">Verified Stations</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Zap className="h-5 w-5 text-blue-500" />
                <span className="text-sm">Instant Updates</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-muted-foreground/50" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-muted/30 to-transparent" />
        <div className="container mx-auto relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: DollarSign, value: `$${totalRaised.toLocaleString()}`, label: "Total Raised", color: "text-green-500", bg: "bg-green-500/10" },
              { icon: Target, value: locations.length.toString(), label: "Fire Stations", color: "text-primary", bg: "bg-primary/10" },
              { icon: Ticket, value: tickets.length.toString(), label: "Tickets Sold", color: "text-blue-500", bg: "bg-blue-500/10" },
              { icon: Trophy, value: winners.length.toString(), label: "Winners Paid", color: "text-yellow-500", bg: "bg-yellow-500/10" },
            ].map((stat, index) => (
              <div 
                key={stat.label}
                className="text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${stat.bg} mb-4 group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
                <p className="text-3xl md:text-4xl font-bold tracking-tight">{stat.value}</p>
                <p className="text-muted-foreground mt-1 text-sm md:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              Simple Process
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Three Easy Steps
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Support your local heroes and get a chance to win in under 5 minutes
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary via-orange-500 to-yellow-500" />
            
            {[
              { 
                step: 1, 
                icon: Flame, 
                title: "Choose a Station", 
                description: "Browse active campaigns from fire stations in your community. Each one needs your help to fund essential equipment.",
                gradient: "from-primary to-orange-500"
              },
              { 
                step: 2, 
                icon: Ticket, 
                title: "Buy Tickets", 
                description: "Purchase raffle tickets securely. More tickets mean more chances to win and greater impact for the station.",
                gradient: "from-orange-500 to-yellow-500"
              },
              { 
                step: 3, 
                icon: Trophy, 
                title: "Win 50%", 
                description: "When the draw happens, one lucky winner takes home 50% of the pot. The other 50% goes directly to the station!",
                gradient: "from-yellow-500 to-green-500"
              },
            ].map((item, index) => (
              <div 
                key={item.step}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <Card className="h-full border-0 shadow-xl card-hover bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-8 text-center relative">
                    {/* Step number */}
                    <div className={`absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-white text-xl font-bold shadow-lg z-10`}>
                      {item.step}
                    </div>
                    
                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br ${item.gradient} bg-opacity-10 mt-8 mb-6`}>
                      <item.icon className="h-10 w-10 text-primary" />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 mesh-gradient opacity-50" />
        <div className="container mx-auto relative">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Flame className="h-4 w-4" />
                Active Now
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-2">Featured Campaigns</h2>
              <p className="text-muted-foreground text-lg">
                These fire stations need your support right now
              </p>
            </div>
            <Link href="/locations">
              <Button variant="outline" size="lg" className="gap-2 group">
                View All Campaigns
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          
          {featuredLocations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredLocations.map((location, index) => (
                <div 
                  key={location.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <LocationCard location={location} />
                </div>
              ))}
            </div>
          ) : (
            <Card className="py-20 border-dashed">
              <CardContent className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                  <Flame className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Active Campaigns</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  There are no active campaigns at the moment. Check back soon for new fundraising opportunities!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Why Support Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-transparent via-muted/30 to-transparent">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Heart className="h-4 w-4" />
              Make a Difference
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Support Fire Stations?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your contribution directly impacts the safety of your community
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Life-Saving Equipment",
                description: "Fund thermal cameras, rescue tools, and protective gear that saves lives during emergencies.",
                color: "text-blue-500",
                bg: "bg-blue-500/10",
                border: "border-blue-500/20"
              },
              {
                icon: Users,
                title: "Community Heroes",
                description: "Support the brave firefighters who risk their lives every day to keep our neighborhoods safe.",
                color: "text-primary",
                bg: "bg-primary/10",
                border: "border-primary/20"
              },
              {
                icon: DollarSign,
                title: "Win While Giving",
                description: "Every ticket gives you a chance to win 50% of the total pot while the other 50% helps your community.",
                color: "text-green-500",
                bg: "bg-green-500/10",
                border: "border-green-500/20"
              },
            ].map((item, index) => (
              <Card 
                key={item.title}
                className={`border ${item.border} card-hover animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${item.bg} mb-6`}>
                    <item.icon className={`h-7 w-7 ${item.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <Card className="relative overflow-hidden border-0 shadow-2xl">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-orange-500 to-yellow-500 animate-gradient" />
            
            {/* Overlay pattern */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
            
            {/* Floating elements */}
            <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
            
            <CardContent className="relative p-12 md:p-20 text-center text-white">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-8 backdrop-blur-sm">
                <Flame className="h-10 w-10" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Ready to Make a Difference?
              </h2>
              <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed">
                Join thousands of supporters who are helping fire stations get the critical equipment they need. Your contribution matters.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/locations">
                  <Button size="lg" variant="secondary" className="text-lg px-8 h-14 gap-2 shadow-xl group">
                    Start Supporting Today
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/admin/dashboard">
                  <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-white/30 text-white hover:bg-white/10">
                    Admin Panel
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
