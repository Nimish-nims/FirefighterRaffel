"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Ticket, Location } from "@/lib/types";
import { 
  Trophy, 
  PartyPopper, 
  DollarSign, 
  Ticket as TicketIcon, 
  Building2,
  Sparkles,
  Users,
  RotateCw,
  CheckCircle2,
  ArrowRight,
  Flame,
} from "lucide-react";

interface LuckyDrawModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  location: Location;
  eligibleTickets: Ticket[];
  onDrawComplete: (winningTicket: Ticket) => void;
  onClose: () => void;
}

type DrawPhase = "preview" | "spinning" | "reveal" | "complete";

export function LuckyDrawModal({
  open,
  onOpenChange,
  location,
  eligibleTickets,
  onDrawComplete,
  onClose,
}: LuckyDrawModalProps) {
  const [phase, setPhase] = useState<DrawPhase>("preview");
  const [spinningTickets, setSpinningTickets] = useState<Ticket[]>([]);
  const [winningTicket, setWinningTicket] = useState<Ticket | null>(null);
  const [spinCount, setSpinCount] = useState(0);

  const prizeAmount = Math.floor(location.currentAmount / 2);
  const stationAmount = location.currentAmount - prizeAmount;

  useEffect(() => {
    if (open) {
      setPhase("preview");
      setWinningTicket(null);
      setSpinCount(0);
    }
  }, [open]);

  const startDraw = () => {
    setPhase("spinning");
    setSpinCount(0);
    
    // Create a spinning effect by cycling through tickets
    const spinInterval = setInterval(() => {
      setSpinCount((prev) => prev + 1);
      
      // Randomly shuffle tickets for visual effect
      const shuffled = [...eligibleTickets].sort(() => Math.random() - 0.5);
      setSpinningTickets(shuffled.slice(0, 3)); // Show 3 tickets at a time
    }, 100);

    // After 2 seconds of spinning, select the winner
    setTimeout(() => {
      clearInterval(spinInterval);
      
      // Randomly select the actual winner
      const randomIndex = Math.floor(Math.random() * eligibleTickets.length);
      const winner = eligibleTickets[randomIndex];
      
      setWinningTicket(winner);
      setSpinningTickets([winner]);
      setPhase("reveal");
      
      // Auto-advance to complete phase after reveal
      setTimeout(() => {
        setPhase("complete");
        onDrawComplete(winner);
      }, 2000);
    }, 2000);
  };

  const handleClose = () => {
    if (phase === "complete") {
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        {phase === "preview" && (
          <>
            <DialogHeader className="text-center pb-4">
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
                <Sparkles className="h-10 w-10 text-yellow-600" />
              </div>
              <DialogTitle className="text-2xl">Ready to Draw Winner</DialogTitle>
              <DialogDescription className="text-base">
                {location.name} - Lucky Draw
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Campaign Info */}
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold">{location.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {location.city}, {location.state}
                      </p>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">
                      <Flame className="h-3 w-3 mr-1" />
                      Active
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Total Raised</p>
                      <p className="text-2xl font-bold">${location.currentAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Prize Pool</p>
                      <p className="text-2xl font-bold text-green-600">${prizeAmount.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Eligible Tickets */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <TicketIcon className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">Eligible Tickets</h3>
                    </div>
                    <Badge variant="secondary" className="text-lg px-3 py-1">
                      {eligibleTickets.length} tickets
                    </Badge>
                  </div>
                  
                  <div className="max-h-48 overflow-y-auto space-y-2 pr-2">
                    {eligibleTickets.slice(0, 10).map((ticket) => (
                      <div
                        key={ticket.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                            {ticket.buyerName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{ticket.buyerName}</p>
                            <p className="text-xs text-muted-foreground font-mono">
                              {ticket.ticketNumber}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          ${ticket.purchaseAmount}
                        </Badge>
                      </div>
                    ))}
                    {eligibleTickets.length > 10 && (
                      <p className="text-sm text-muted-foreground text-center py-2">
                        + {eligibleTickets.length - 10} more tickets
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Prize Distribution Preview */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-1">Winner Prize</p>
                    <p className="text-2xl font-bold text-green-600">
                      ${prizeAmount.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="p-4 text-center">
                    <Building2 className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-1">To Station</p>
                    <p className="text-2xl font-bold text-primary">
                      ${stationAmount.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <DialogFooter className="gap-3">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button onClick={startDraw} className="gap-2 shadow-lg shadow-primary/20">
                <Sparkles className="h-4 w-4" />
                Start Lucky Draw
                <ArrowRight className="h-4 w-4" />
              </Button>
            </DialogFooter>
          </>
        )}

        {phase === "spinning" && (
          <>
            <DialogHeader className="text-center pb-4">
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center animate-pulse">
                <RotateCw className="h-10 w-10 text-yellow-600 animate-spin" />
              </div>
              <DialogTitle className="text-2xl">Drawing Winner...</DialogTitle>
              <DialogDescription className="text-base">
                Selecting a random ticket from {eligibleTickets.length} eligible tickets
              </DialogDescription>
            </DialogHeader>

            <div className="py-8">
              <div className="relative h-64 overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 via-orange-500/10 to-yellow-500/10 border-2 border-primary/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <RotateCw className="h-16 w-16 text-primary mx-auto animate-spin" />
                    <p className="text-lg font-semibold text-muted-foreground">
                      Spinning the wheel...
                    </p>
                  </div>
                </div>
                
                {/* Spinning tickets display */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 p-4">
                  {spinningTickets.map((ticket, index) => (
                    <div
                      key={`${ticket.id}-${spinCount}-${index}`}
                      className="flex-1 max-w-[200px] p-4 rounded-xl bg-background border-2 border-primary/30 shadow-lg transform transition-all duration-100"
                      style={{
                        animation: `pulse 0.5s ease-in-out infinite`,
                        animationDelay: `${index * 0.1}s`,
                      }}
                    >
                      <div className="text-center space-y-2">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-orange-500/20 flex items-center justify-center mx-auto">
                          <span className="text-sm font-bold text-primary">
                            {ticket.buyerName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                          </span>
                        </div>
                        <p className="font-semibold text-sm truncate">{ticket.buyerName}</p>
                        <Badge variant="secondary" className="font-mono text-xs">
                          {ticket.ticketNumber}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {phase === "reveal" && winningTicket && (
          <>
            <DialogHeader className="text-center pb-4">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-2xl shadow-yellow-500/50 animate-scale-in">
                <Trophy className="h-12 w-12 text-white" />
              </div>
              <DialogTitle className="text-3xl flex items-center justify-center gap-2">
                <PartyPopper className="h-7 w-7 text-yellow-500 animate-bounce" />
                Winner Selected!
                <PartyPopper className="h-7 w-7 text-yellow-500 animate-bounce scale-x-[-1]" />
              </DialogTitle>
              <DialogDescription className="text-base">
                Congratulations to our lucky winner!
              </DialogDescription>
            </DialogHeader>

            <div className="py-6 space-y-6">
              {/* Winner Card */}
              <Card className="border-2 border-yellow-500/50 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 animate-fade-in-up">
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <div className="h-20 w-20 rounded-full bg-gradient-to-br from-yellow-500/30 to-orange-500/30 flex items-center justify-center mx-auto">
                      <span className="text-2xl font-bold text-white">
                        {winningTicket.buyerName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <p className="text-2xl font-bold mb-1">{winningTicket.buyerName}</p>
                      <p className="text-muted-foreground">{winningTicket.buyerEmail}</p>
                    </div>
                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground mb-2">Winning Ticket</p>
                      <Badge className="bg-primary text-primary-foreground text-lg px-4 py-2 font-mono">
                        {winningTicket.ticketNumber}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Prize Amount */}
              <div className="text-center p-6 rounded-xl bg-green-500/10 border-2 border-green-500/30">
                <p className="text-sm text-muted-foreground mb-2">Prize Amount</p>
                <p className="text-4xl font-bold text-green-600">
                  ${prizeAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </>
        )}

        {phase === "complete" && winningTicket && (
          <>
            <DialogHeader className="text-center pb-4">
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <DialogTitle className="text-2xl">Draw Complete!</DialogTitle>
              <DialogDescription className="text-base">
                Winner has been recorded and saved
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
              {/* Winner Summary */}
              <Card className="border-2 border-yellow-500/30">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Winner</span>
                      <span className="font-semibold">{winningTicket.buyerName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Ticket</span>
                      <Badge variant="secondary" className="font-mono">
                        {winningTicket.ticketNumber}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <span className="text-sm text-muted-foreground">Prize</span>
                      <span className="text-2xl font-bold text-green-600">
                        ${prizeAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Distribution */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="border-green-500/20 bg-green-500/5">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="h-5 w-5 text-green-600 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground mb-1">To Winner</p>
                    <p className="text-xl font-bold text-green-600">
                      ${prizeAmount.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="p-4 text-center">
                    <Building2 className="h-5 w-5 text-primary mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground mb-1">To Station</p>
                    <p className="text-xl font-bold text-primary">
                      ${stationAmount.toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <DialogFooter>
              <Button onClick={handleClose} className="w-full" size="lg">
                Done
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

