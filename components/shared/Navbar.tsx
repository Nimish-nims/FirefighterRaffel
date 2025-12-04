"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Flame, Menu, X, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-background/80 backdrop-blur-xl border-b shadow-sm" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-primary via-orange-500 to-yellow-500 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300 group-hover:scale-105">
            <Flame className="h-5 w-5 text-white" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary via-orange-500 to-yellow-500 blur-lg opacity-0 group-hover:opacity-50 transition-opacity" />
          </div>
          <div className="hidden sm:block">
            <span className="text-lg font-bold tracking-tight">Fire Station</span>
            <span className="text-lg font-light text-muted-foreground ml-1">Fundraiser</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/">
            <Button variant="ghost" className="text-sm font-medium hover:bg-primary/10 hover:text-primary">
              Home
            </Button>
          </Link>
          <Link href="/locations">
            <Button variant="ghost" className="text-sm font-medium hover:bg-primary/10 hover:text-primary">
              Campaigns
            </Button>
          </Link>
          <Link href="/admin/dashboard">
            <Button variant="ghost" className="text-sm font-medium hover:bg-primary/10 hover:text-primary">
              Admin
            </Button>
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/locations" className="hidden md:block">
            <Button size="sm" className="gap-2 shadow-lg shadow-primary/20 font-medium group">
              <Sparkles className="h-4 w-4" />
              <span>Support Now</span>
            </Button>
          </Link>
          
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur-xl animate-fade-in-up">
          <div className="container mx-auto px-4 py-4 space-y-1">
            <Link href="/" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start h-12 text-base">
                Home
              </Button>
            </Link>
            <Link href="/locations" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start h-12 text-base">
                Campaigns
              </Button>
            </Link>
            <Link href="/admin/dashboard" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="ghost" className="w-full justify-start h-12 text-base">
                Admin
              </Button>
            </Link>
            <div className="pt-2">
              <Link href="/locations" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full h-12 gap-2 text-base font-medium">
                  <Sparkles className="h-4 w-4" />
                  Support Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
