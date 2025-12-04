"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Location } from "@/lib/types";
import { MapPin, Calendar, ArrowRight, Flame, Ticket, TrendingUp, CheckCircle2, Trophy } from "lucide-react";
import Image from "next/image";

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  const progress = (location.currentAmount / location.targetAmount) * 100;
  const isGoalReached = progress >= 100;
  const daysUntilDraw = Math.ceil(
    (new Date(location.drawDate).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );
  const prizePool = Math.floor(location.currentAmount / 2);

  const getStatusBadge = () => {
    switch (location.status) {
      case "ACTIVE":
        return (
          <Badge className="bg-green-500/90 hover:bg-green-500 text-white border-0 shadow-lg backdrop-blur-sm">
            <span className="relative flex h-2 w-2 mr-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            Active
          </Badge>
        );
      case "PAUSED":
        return (
          <Badge className="bg-yellow-500/90 hover:bg-yellow-500 text-white border-0 shadow-lg backdrop-blur-sm">
            Paused
          </Badge>
        );
      case "COMPLETED":
        return (
          <Badge className="bg-blue-500/90 hover:bg-blue-500 text-white border-0 shadow-lg backdrop-blur-sm">
            Completed
          </Badge>
        );
      case "CANCELLED":
        return (
          <Badge variant="destructive" className="shadow-lg backdrop-blur-sm">
            Cancelled
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <Link href={`/locations/${location.id}`} className="block group">
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover bg-card/80 backdrop-blur-sm">
        {/* Image Section */}
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={location.imageUrl}
            alt={location.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Status badge */}
          <div className="absolute top-4 right-4">{getStatusBadge()}</div>
          
          {/* Prize pool highlight */}
          <div className="absolute top-4 left-4">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-white text-sm font-medium">
              <Flame className="h-4 w-4 text-orange-400" />
              <span>${prizePool.toLocaleString()} Prize</span>
            </div>
          </div>
          
          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-primary-foreground transition-colors">
              {location.name}
            </h3>
            <div className="flex items-center gap-1.5 text-white/80 text-sm">
              <MapPin className="h-4 w-4" />
              <span>
                {location.city}, {location.state}
              </span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <CardContent className="p-5 space-y-5">
          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
            {location.description}
          </p>

          {/* Progress Section */}
          <div className="space-y-3">
            {/* Progress bar */}
            <div className="relative h-3 rounded-full bg-muted overflow-hidden">
              <div 
                className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${
                  isGoalReached 
                    ? 'bg-gradient-to-r from-green-500 to-emerald-400' 
                    : 'bg-gradient-to-r from-primary to-orange-500 progress-animated'
                }`}
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
              {/* Shine effect for completed goals */}
              {isGoalReached && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine" />
              )}
            </div>
            
            {/* Progress stats */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-lg font-bold">
                  ${location.currentAmount.toLocaleString()}
                </span>
                <span className="text-muted-foreground text-sm ml-1">
                  of ${location.targetAmount.toLocaleString()}
                </span>
              </div>
              {isGoalReached ? (
                <div className="flex items-center gap-1.5 text-green-600 font-semibold">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>100%</span>
                </div>
              ) : (
                <div className="flex items-center gap-1 text-primary font-semibold">
                  <TrendingUp className="h-4 w-4" />
                  <span>{progress.toFixed(0)}%</span>
                </div>
              )}
            </div>

            {/* Goal Reached Banner */}
            {isGoalReached && (
              <div className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-green-500/10 border border-green-500/20">
                <Trophy className="h-4 w-4 text-green-600" />
                <span className="text-sm font-semibold text-green-700">Goal Reached!</span>
              </div>
            )}
          </div>

          {/* Info row */}
          <div className="flex items-center justify-between pt-4 border-t border-border/50">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <Ticket className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Ticket Price</p>
                <p className="font-bold">${location.ticketPrice}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-orange-500/10">
                <Calendar className="h-4 w-4 text-orange-500" />
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Draw Date</p>
                <p className="font-bold">
                  {daysUntilDraw > 0 ? `${daysUntilDraw} days` : "Complete"}
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Button className="w-full h-12 gap-2 text-base font-semibold group/btn shadow-lg shadow-primary/20">
            Support This Station
            <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
