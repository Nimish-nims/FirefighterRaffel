"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { useData } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { TicketSelector } from "@/components/public/TicketSelector";
import { SupportersList } from "@/components/public/SupportersList";
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Trophy, 
  ArrowLeft, 
  Flame,
  Users,
  Target,
  Clock,
  Sparkles,
  Shield,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import Link from "next/link";

export default function LocationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getLocationById, getTickets } = useData();
  const location = getLocationById(id);
  const tickets = getTickets(id);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [selectedTotal, setSelectedTotal] = useState(0);

  if (!location) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center border-dashed">
          <CardContent className="py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted mb-6">
              <MapPin className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Campaign Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The campaign you&apos;re looking for doesn&apos;t exist or has been removed.
            </p>
            <Link href="/locations">
              <Button className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                View All Campaigns
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const progress = (location.currentAmount / location.targetAmount) * 100;
  const isGoalReached = progress >= 100;
  const prizePool = Math.floor(location.currentAmount / 2);
  const daysUntilDraw = Math.ceil(
    (new Date(location.drawDate).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const handleQuantityChange = (quantity: number, total: number) => {
    setSelectedQuantity(quantity);
    setSelectedTotal(total);
  };

  const handleBuyTickets = () => {
    if (location.status !== "ACTIVE") {
      toast.error("This campaign is not currently accepting ticket purchases");
      return;
    }
    sessionStorage.setItem(
      "pendingPurchase",
      JSON.stringify({
        locationId: location.id,
        locationName: location.name,
        quantity: selectedQuantity,
        ticketPrice: location.ticketPrice,
        total: selectedTotal,
      })
    );
    router.push("/checkout");
  };

  const getStatusBadge = () => {
    switch (location.status) {
      case "ACTIVE":
        return (
          <Badge className="bg-green-500/90 hover:bg-green-500 text-white border-0 shadow-lg backdrop-blur-sm text-sm px-4 py-1">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            Active Campaign
          </Badge>
        );
      case "PAUSED":
        return <Badge className="bg-yellow-500/90 text-white border-0 shadow-lg text-sm px-4 py-1">Paused</Badge>;
      case "COMPLETED":
        return <Badge className="bg-blue-500/90 text-white border-0 shadow-lg text-sm px-4 py-1">Completed</Badge>;
      case "CANCELLED":
        return <Badge variant="destructive" className="shadow-lg text-sm px-4 py-1">Cancelled</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src={location.imageUrl}
          alt={location.name}
          fill
          className="object-cover"
          priority
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        
        {/* Back button */}
        <div className="absolute top-6 left-6 z-10">
          <Link href="/locations">
            <Button variant="outline" size="sm" className="gap-2 glass border-white/20 text-white hover:text-white hover:bg-white/20">
              <ArrowLeft className="h-4 w-4" />
              Back to Campaigns
            </Button>
          </Link>
        </div>
        
        {/* Status badge */}
        <div className="absolute top-6 right-6 z-10">
          {getStatusBadge()}
        </div>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container mx-auto">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-white/80 mb-4">
                <MapPin className="h-4 w-4" />
                <span>
                  {location.address}, {location.city}, {location.state} {location.zipCode}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                {location.name}
              </h1>
              
              {/* Quick stats */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-white">
                  <Trophy className="h-4 w-4 text-yellow-400" />
                  <span className="font-semibold">${prizePool.toLocaleString()}</span>
                  <span className="text-white/70">Prize Pool</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-white">
                  <Clock className="h-4 w-4 text-blue-400" />
                  <span className="font-semibold">{daysUntilDraw > 0 ? daysUntilDraw : 0}</span>
                  <span className="text-white/70">{daysUntilDraw === 1 ? "Day Left" : "Days Left"}</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-white">
                  <Users className="h-4 w-4 text-green-400" />
                  <span className="font-semibold">{tickets.length}</span>
                  <span className="text-white/70">Supporters</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Flame className="h-6 w-6 text-primary" />
                  About This Campaign
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {location.description}
                </p>
              </CardContent>
            </Card>

            {/* Progress Section */}
            <Card className="border-0 shadow-lg overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-primary via-orange-500 to-yellow-500" />
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Target className="h-6 w-6 text-primary" />
                  Campaign Progress
                </h2>
                
                {/* Progress bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-end mb-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Raised</p>
                      <p className="text-3xl font-bold">${location.currentAmount.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Goal</p>
                      <p className="text-xl font-semibold text-muted-foreground">${location.targetAmount.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="relative h-4 rounded-full bg-muted overflow-hidden">
                    <div 
                      className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${
                        isGoalReached 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-400' 
                          : 'bg-gradient-to-r from-primary to-orange-500 progress-animated'
                      }`}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                    {isGoalReached && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine" />
                    )}
                  </div>
                  {isGoalReached ? (
                    <div className="flex items-center gap-2 mt-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-700">Goal Reached! 100% Funded</span>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground mt-2">
                      <span className="font-semibold text-primary">{progress.toFixed(1)}%</span> of goal reached
                    </p>
                  )}
                </div>
                
                {/* Stats grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t">
                  <div className="text-center p-4 rounded-xl bg-green-500/10">
                    <Trophy className="h-6 w-6 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">${prizePool.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Prize Pool</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-primary/10">
                    <Flame className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold">${prizePool.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">To Station</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-blue-500/10">
                    <Calendar className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{new Date(location.drawDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    <p className="text-xs text-muted-foreground">Draw Date</p>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-purple-500/10">
                    <Users className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{tickets.length}</p>
                    <p className="text-xs text-muted-foreground">Tickets Sold</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Supporters */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <SupportersList tickets={tickets} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Ticket Purchase */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary via-orange-500 to-yellow-500" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Sparkles className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Buy Tickets</h3>
                      <p className="text-sm text-muted-foreground">Support & Win</p>
                    </div>
                  </div>
                  
                  <TicketSelector
                    location={location}
                    onQuantityChange={handleQuantityChange}
                  />
                  
                  <Button
                    className="w-full mt-6 h-14 text-lg font-semibold gap-2 shadow-lg shadow-primary/25"
                    size="lg"
                    onClick={handleBuyTickets}
                    disabled={location.status !== "ACTIVE"}
                  >
                    <Flame className="h-5 w-5" />
                    Buy {selectedQuantity} {selectedQuantity === 1 ? "Ticket" : "Tickets"}
                  </Button>
                  
                  {location.status !== "ACTIVE" && (
                    <p className="text-sm text-muted-foreground mt-3 text-center">
                      This campaign is not currently accepting purchases
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* Trust badges */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-green-500/10">
                        <Shield className="h-5 w-5 text-green-500" />
                      </div>
                      <div>
                        <p className="font-medium">Secure Payment</p>
                        <p className="text-sm text-muted-foreground">Your information is protected</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10">
                        <Trophy className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="font-medium">50/50 Split</p>
                        <p className="text-sm text-muted-foreground">Half to winner, half to station</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Flame className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Direct Impact</p>
                        <p className="text-sm text-muted-foreground">Funds essential equipment</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
