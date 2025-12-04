import Link from "next/link";
import { Flame, Heart, MapPin, Shield, Trophy } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t bg-gradient-to-b from-muted/30 to-muted/50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl -translate-x-1/2 translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-orange-500/5 blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="container mx-auto px-4 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-primary via-orange-500 to-yellow-500 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                <Flame className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight">Fire Station</span>
                <span className="text-lg font-light text-muted-foreground ml-1">Fundraiser</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Empowering communities to support their local fire stations through innovative 50/50 raffle fundraising.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="h-4 w-4 text-primary" />
              <span>Made with love for heroes</span>
            </div>
          </div>

          {/* Public Links */}
          <div>
            <h3 className="font-semibold mb-6 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors" />
                  Home
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors" />
                  All Campaigns
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors" />
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Admin Links */}
          <div>
            <h3 className="font-semibold mb-6 flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              Admin
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/admin/dashboard" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors" />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/admin/locations" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors" />
                  Manage Locations
                </Link>
              </li>
              <li>
                <Link href="/admin/tickets" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors" />
                  View Tickets
                </Link>
              </li>
              <li>
                <Link href="/admin/winners" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors" />
                  Winners
                </Link>
              </li>
            </ul>
          </div>

          {/* Stats/Info */}
          <div>
            <h3 className="font-semibold mb-6 flex items-center gap-2">
              <Trophy className="h-4 w-4 text-primary" />
              Why Support?
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-green-500 font-bold">50%</span>
                </div>
                <div>
                  <p className="font-medium">To Winners</p>
                  <p className="text-muted-foreground text-xs">You could win half the pot!</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-primary font-bold">50%</span>
                </div>
                <div>
                  <p className="font-medium">To Station</p>
                  <p className="text-muted-foreground text-xs">Funds essential equipment</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Fire Station Fundraiser. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              Built with <span className="gradient-text font-semibold">Next.js</span> & <span className="gradient-text font-semibold">ShadCN</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
