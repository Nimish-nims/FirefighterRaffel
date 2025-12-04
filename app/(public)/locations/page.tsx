"use client";

import { useState, useMemo } from "react";
import { useData } from "@/context/DataContext";
import { LocationCard } from "@/components/public/LocationCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  SlidersHorizontal, 
  Flame, 
  Target, 
  Ticket, 
  Trophy,
  ArrowUpDown,
  Filter,
  X,
  Sparkles,
  MapPin,
} from "lucide-react";

type SortOption = "newest" | "most-funded" | "ending-soon";

export default function LocationsPage() {
  const { getLocations, getTickets } = useData();
  const locations = getLocations();
  const tickets = getTickets();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [showFilters, setShowFilters] = useState(false);

  const stats = useMemo(() => {
    const active = locations.filter((loc) => loc.status === "ACTIVE").length;
    const totalRaised = locations.reduce((sum, loc) => sum + loc.currentAmount, 0);
    const totalTickets = tickets.length;
    return { active, totalRaised, totalTickets };
  }, [locations, tickets]);

  const filteredAndSorted = useMemo(() => {
    let filtered = locations;

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((loc) => loc.status === statusFilter);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (loc) =>
          loc.name.toLowerCase().includes(query) ||
          loc.city.toLowerCase().includes(query) ||
          loc.state.toLowerCase().includes(query)
      );
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "most-funded":
          return b.currentAmount - a.currentAmount;
        case "ending-soon":
          return (
            new Date(a.drawDate).getTime() - new Date(b.drawDate).getTime()
          );
        default:
          return 0;
      }
    });

    return sorted;
  }, [locations, statusFilter, searchQuery, sortBy]);

  const hasActiveFilters = statusFilter !== "all" || searchQuery !== "";

  const clearFilters = () => {
    setStatusFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen">
      {/* Hero Header */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        
        {/* Floating elements */}
        <div className="absolute top-10 left-[5%] w-48 h-48 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="absolute bottom-0 right-[10%] w-64 h-64 rounded-full bg-orange-500/15 blur-3xl animate-float-delayed" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <MapPin className="h-4 w-4" />
              <span>{stats.active} Active Campaigns</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up">
              All Campaigns
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground animate-fade-in-up stagger-1">
              Browse and support fire stations across your community. Every ticket makes a difference.
            </p>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-3 gap-4 mt-12 max-w-2xl animate-fade-in-up stagger-2">
            <div className="flex items-center gap-3 p-4 rounded-xl glass border border-white/10">
              <div className="p-2 rounded-lg bg-primary/10">
                <Flame className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{locations.length}</p>
                <p className="text-xs text-muted-foreground">Stations</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl glass border border-white/10">
              <div className="p-2 rounded-lg bg-green-500/10">
                <Target className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">${(stats.totalRaised / 1000).toFixed(0)}k</p>
                <p className="text-xs text-muted-foreground">Raised</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl glass border border-white/10">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Ticket className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalTickets}</p>
                <p className="text-xs text-muted-foreground">Tickets</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 pb-20 -mt-4">
        {/* Search and Filters */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardContent className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search by station name or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-base bg-muted/50 border-0"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              
              {/* Desktop Filters */}
              <div className="hidden md:flex gap-3">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px] h-12 bg-muted/50 border-0">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ACTIVE">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        Active
                      </span>
                    </SelectItem>
                    <SelectItem value="PAUSED">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-yellow-500" />
                        Paused
                      </span>
                    </SelectItem>
                    <SelectItem value="COMPLETED">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        Completed
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
                
                <Select
                  value={sortBy}
                  onValueChange={(value) => setSortBy(value as SortOption)}
                >
                  <SelectTrigger className="w-[160px] h-12 bg-muted/50 border-0">
                    <ArrowUpDown className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Sort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="most-funded">Most Funded</SelectItem>
                    <SelectItem value="ending-soon">Ending Soon</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Mobile Filter Toggle */}
              <Button
                variant="outline"
                className="md:hidden h-12 gap-2 bg-muted/50 border-0"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {hasActiveFilters && (
                  <Badge className="h-5 w-5 p-0 flex items-center justify-center bg-primary text-[10px]">
                    !
                  </Badge>
                )}
              </Button>
            </div>

            {/* Mobile Filters Panel */}
            {showFilters && (
              <div className="md:hidden mt-4 pt-4 border-t space-y-4">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full h-12 bg-muted/50 border-0">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="PAUSED">Paused</SelectItem>
                    <SelectItem value="COMPLETED">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={sortBy}
                  onValueChange={(value) => setSortBy(value as SortOption)}
                >
                  <SelectTrigger className="w-full h-12 bg-muted/50 border-0">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="most-funded">Most Funded</SelectItem>
                    <SelectItem value="ending-soon">Ending Soon</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                <span className="text-sm text-muted-foreground">Active filters:</span>
                {statusFilter !== "all" && (
                  <Badge variant="secondary" className="gap-1 pr-1">
                    {statusFilter}
                    <button
                      onClick={() => setStatusFilter("all")}
                      className="ml-1 p-0.5 rounded-full hover:bg-muted"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {searchQuery && (
                  <Badge variant="secondary" className="gap-1 pr-1">
                    &quot;{searchQuery}&quot;
                    <button
                      onClick={() => setSearchQuery("")}
                      className="ml-1 p-0.5 rounded-full hover:bg-muted"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-muted-foreground hover:text-foreground"
                >
                  Clear all
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredAndSorted.length}</span> of {locations.length} campaigns
          </p>
        </div>

        {/* Results Grid */}
        {filteredAndSorted.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredAndSorted.map((location, index) => (
              <div 
                key={location.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <LocationCard location={location} />
              </div>
            ))}
          </div>
        ) : (
          <Card className="py-20 border-dashed">
            <CardContent className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
                <Search className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No campaigns found</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                We couldn&apos;t find any campaigns matching your criteria. Try adjusting your filters or search terms.
              </p>
              {hasActiveFilters && (
                <Button onClick={clearFilters} variant="outline" className="gap-2">
                  <X className="h-4 w-4" />
                  Clear all filters
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
