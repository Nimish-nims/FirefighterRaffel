"use client";

import { useData } from "@/context/DataContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  MapPin,
  TrendingUp,
  Ticket,
  Calendar,
  DollarSign,
  ArrowUpRight,
  Trophy,
  Users,
  Flame,
  ChevronRight,
  Mail,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const { getLocations, getTickets, getWinners } = useData();
  const locations = getLocations();
  const tickets = getTickets();
  const winners = getWinners();

  const activeLocations = locations.filter((loc) => loc.status === "ACTIVE");
  const totalRaised = locations.reduce((sum, loc) => sum + loc.currentAmount, 0);
  const totalTarget = locations.reduce((sum, loc) => sum + loc.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalRaised / totalTarget) * 100 : 0;

  const recentTickets = tickets
    .sort((a, b) => new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime())
    .slice(0, 5);

  const upcomingDraws = locations
    .filter((loc) => loc.status === "ACTIVE")
    .sort((a, b) => new Date(a.drawDate).getTime() - new Date(b.drawDate).getTime())
    .slice(0, 4);

  const uniqueSupporters = new Set(tickets.map(t => t.buyerEmail)).size;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here&apos;s an overview of your fundraising campaigns.
          </p>
        </div>
        <Link href="/admin/locations/new">
          <Button className="gap-2 shadow-lg shadow-primary/20">
            <Flame className="h-4 w-4" />
            New Campaign
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border shadow-sm hover:shadow-md transition-all hover:border-green-500/30 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Raised</p>
                <p className="text-3xl font-bold mt-1">${totalRaised.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>{overallProgress.toFixed(1)}% of goal</span>
                </div>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-green-500/20 to-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <DollarSign className="h-7 w-7 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border shadow-sm hover:shadow-md transition-all hover:border-blue-500/30 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Campaigns</p>
                <p className="text-3xl font-bold mt-1">{activeLocations.length}</p>
                <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{locations.length} total locations</span>
                </div>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MapPin className="h-7 w-7 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border shadow-sm hover:shadow-md transition-all hover:border-purple-500/30 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tickets Sold</p>
                <p className="text-3xl font-bold mt-1">{tickets.length}</p>
                <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{uniqueSupporters} unique supporters</span>
                </div>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Ticket className="h-7 w-7 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border shadow-sm hover:shadow-md transition-all hover:border-yellow-500/30 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Winners Paid</p>
                <p className="text-3xl font-bold mt-1">{winners.length}</p>
                <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
                  <Trophy className="h-4 w-4" />
                  <span>Successful draws</span>
                </div>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Trophy className="h-7 w-7 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card className="border shadow-sm overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-primary via-orange-500 to-yellow-500" />
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Overall Fundraising Progress</CardTitle>
              <CardDescription>
                ${totalRaised.toLocaleString()} raised of ${totalTarget.toLocaleString()} goal across all campaigns
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-lg font-bold px-4 py-1">
              {overallProgress.toFixed(0)}%
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pb-6">
          <div className="relative h-4 rounded-full bg-muted overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-orange-500 rounded-full transition-all duration-500 progress-animated"
              style={{ width: `${Math.min(overallProgress, 100)}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            <span>$0</span>
            <span>${totalTarget.toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tickets */}
        <Card className="border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/30 py-4">
            <div>
              <CardTitle className="text-lg">Recent Tickets</CardTitle>
              <CardDescription>Latest ticket purchases</CardDescription>
            </div>
            <Link href="/admin/tickets">
              <Button variant="ghost" size="sm" className="gap-1 text-primary hover:text-primary">
                View All
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {recentTickets.length > 0 ? (
              <div className="divide-y">
                {recentTickets.map((ticket, index) => (
                  <div 
                    key={ticket.id} 
                    className={`flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors ${index % 2 === 1 ? 'bg-muted/20' : ''}`}
                  >
                    <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary/20 to-orange-500/20 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">
                        {ticket.buyerName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{ticket.buyerName}</p>
                      <p className="text-xs text-muted-foreground font-mono">
                        {ticket.ticketNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-600">${ticket.purchaseAmount}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(ticket.purchasedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                  <Ticket className="h-7 w-7" />
                </div>
                <p className="font-medium">No tickets yet</p>
                <p className="text-sm">Tickets will appear here as purchases come in</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Draws */}
        <Card className="border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/30 py-4">
            <div>
              <CardTitle className="text-lg">Upcoming Draws</CardTitle>
              <CardDescription>Campaigns ending soon</CardDescription>
            </div>
            <Link href="/admin/winners">
              <Button variant="ghost" size="sm" className="gap-1 text-primary hover:text-primary">
                View All
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {upcomingDraws.length > 0 ? (
              <div className="divide-y">
                {upcomingDraws.map((location, index) => {
                  const daysUntil = Math.ceil(
                    (new Date(location.drawDate).getTime() - new Date().getTime()) /
                      (1000 * 60 * 60 * 24)
                  );
                  const progress = (location.currentAmount / location.targetAmount) * 100;
                  return (
                    <div 
                      key={location.id} 
                      className={`p-4 hover:bg-muted/50 transition-colors ${index % 2 === 1 ? 'bg-muted/20' : ''}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary/20 to-orange-500/20 flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-primary" />
                          </div>
                          <p className="font-semibold truncate">{location.name}</p>
                        </div>
                        <Badge 
                          className={
                            daysUntil <= 3 
                              ? "bg-red-500/10 text-red-700 border-red-500/30" 
                              : daysUntil <= 7 
                              ? "bg-yellow-500/10 text-yellow-700 border-yellow-500/30"
                              : "bg-muted text-muted-foreground"
                          }
                        >
                          <Calendar className="h-3 w-3 mr-1" />
                          {daysUntil > 0 ? `${daysUntil}d left` : "Today"}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Progress value={progress} className="h-2 flex-1" />
                          <span className="text-xs font-medium w-10 text-right">{progress.toFixed(0)}%</span>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>${location.currentAmount.toLocaleString()} raised</span>
                          <span>Goal: ${location.targetAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                  <Calendar className="h-7 w-7" />
                </div>
                <p className="font-medium">No upcoming draws</p>
                <p className="text-sm">Active campaigns will appear here</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
