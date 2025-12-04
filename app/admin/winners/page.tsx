"use client";

import { useState } from "react";
import { useData } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LuckyDrawModal } from "@/components/admin/LuckyDrawModal";
import { DrawWinnerModal } from "@/components/admin/DrawWinnerModal";
import { toast } from "sonner";
import { Trophy, DollarSign, Sparkles, CheckCircle2, Calendar, MapPin, Ticket, ArrowRight, Users } from "lucide-react";
import { Ticket as TicketType, Winner } from "@/lib/types";

export default function WinnersPage() {
  const { getWinners, getLocations, getTickets, drawWinner } = useData();
  const winners = getWinners();
  const locations = getLocations();
  const tickets = getTickets();
  const [luckyDrawOpen, setLuckyDrawOpen] = useState(false);
  const [drawModalOpen, setDrawModalOpen] = useState(false);
  const [locationToDraw, setLocationToDraw] = useState<string | null>(null);
  const [drawnWinner, setDrawnWinner] = useState<{
    winner: Winner;
    winningTicket: TicketType;
    location: any;
  } | null>(null);

  const completedLocations = locations.filter((loc) => loc.status === "COMPLETED");
  const locationsWithWinners = winners.map((w) => w.locationId);
  const locationsReadyForDraw = completedLocations.filter(
    (loc) => !locationsWithWinners.includes(loc.id)
  );

  const handleDrawClick = (locationId: string) => {
    setLocationToDraw(locationId);
    setLuckyDrawOpen(true);
  };

  const handleDrawComplete = (winningTicket: TicketType) => {
    if (!locationToDraw) return;

    // Actually perform the draw
    const winner = drawWinner(locationToDraw);
    if (winner) {
      const location = locations.find((l) => l.id === locationToDraw);
      setDrawnWinner({ winner, winningTicket, location: location! });
      setLuckyDrawOpen(false);
      setDrawModalOpen(true);
      toast.success("Winner drawn successfully!");
    } else {
      toast.error("Unable to draw winner. Please try again.");
      setLuckyDrawOpen(false);
    }
  };

  const getEligibleTickets = (locationId: string) => {
    return tickets.filter(
      (ticket) => ticket.locationId === locationId && !ticket.isWinner
    );
  };

  const getLocationName = (locationId: string) => {
    const location = locations.find((loc) => loc.id === locationId);
    return location ? location.name : "Unknown";
  };

  const getTicketNumber = (ticketId: string) => {
    const ticket = tickets.find((t) => t.id === ticketId);
    return ticket ? ticket.ticketNumber : "Unknown";
  };

  const getWinnerName = (ticketId: string) => {
    const ticket = tickets.find((t) => t.id === ticketId);
    return ticket ? ticket.buyerName : "Unknown";
  };

  const getWinnerEmail = (ticketId: string) => {
    const ticket = tickets.find((t) => t.id === ticketId);
    return ticket ? ticket.buyerEmail : "Unknown";
  };

  const totalPrizesPaid = winners.reduce((sum, w) => sum + w.prizeAmount, 0);
  const totalStationFunds = winners.reduce((sum, w) => sum + w.stationAmount, 0);
  const claimedCount = winners.filter(w => w.claimed).length;

  const selectedLocation = locationToDraw 
    ? locations.find((loc) => loc.id === locationToDraw)
    : null;
  const eligibleTickets = locationToDraw 
    ? getEligibleTickets(locationToDraw)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Winners</h1>
        <p className="text-muted-foreground">
          Manage raffle winners and draw new winners for completed campaigns
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 flex items-center justify-center">
              <Trophy className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-3xl font-bold">{winners.length}</p>
              <p className="text-sm text-muted-foreground">Total Winners</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/10 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-3xl font-bold">${totalPrizesPaid.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Prizes Paid</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-3xl font-bold">${totalStationFunds.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">To Stations</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/10 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-3xl font-bold">{claimedCount}/{winners.length}</p>
              <p className="text-sm text-muted-foreground">Claimed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ready for Draw */}
      {locationsReadyForDraw.length > 0 && (
        <Card className="border-2 border-yellow-500/50 shadow-md bg-gradient-to-r from-yellow-500/5 to-orange-500/5">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-yellow-500/20">
                <Sparkles className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Ready for Draw</CardTitle>
                <CardDescription>
                  {locationsReadyForDraw.length} completed campaign{locationsReadyForDraw.length !== 1 ? 's' : ''} awaiting winner selection
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {locationsReadyForDraw.map((location) => {
                const eligibleTickets = getEligibleTickets(location.id);
                return (
                  <div
                    key={location.id}
                    className="flex items-center justify-between p-5 rounded-xl bg-background border hover:border-primary/50 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-yellow-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-lg">{location.name}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3.5 w-3.5" />
                            ${location.currentAmount.toLocaleString()} raised
                          </span>
                          <span className="flex items-center gap-1">
                            <Trophy className="h-3.5 w-3.5 text-green-600" />
                            ${Math.floor(location.currentAmount / 2).toLocaleString()} prize
                          </span>
                          <span className="flex items-center gap-1">
                            <Ticket className="h-3.5 w-3.5 text-blue-600" />
                            {eligibleTickets.length} tickets
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      onClick={() => handleDrawClick(location.id)} 
                      className="gap-2 shadow-lg shadow-primary/20 group-hover:shadow-primary/30"
                    >
                      <Sparkles className="h-4 w-4" />
                      Start Draw
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Winners List */}
      <Card className="border shadow-sm overflow-hidden">
        <CardHeader className="border-b bg-muted/30 py-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Drawn Winners</CardTitle>
              <CardDescription>
                Complete list of all raffle winners and their prizes
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="font-semibold text-foreground h-12">Winner</TableHead>
                <TableHead className="font-semibold text-foreground h-12">Campaign</TableHead>
                <TableHead className="font-semibold text-foreground h-12 text-right">Prize</TableHead>
                <TableHead className="font-semibold text-foreground h-12 text-right">To Station</TableHead>
                <TableHead className="font-semibold text-foreground h-12">Draw Date</TableHead>
                <TableHead className="font-semibold text-foreground h-12">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {winners.length > 0 ? (
                winners.map((winner, index) => (
                  <TableRow 
                    key={winner.id}
                    className={`
                      hover:bg-muted/50 transition-colors
                      ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}
                    `}
                  >
                    <TableCell className="py-4">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-yellow-500/30 to-orange-500/30 flex items-center justify-center">
                          <Trophy className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div>
                          <p className="font-semibold">{getWinnerName(winner.ticketId)}</p>
                          <p className="text-sm text-muted-foreground">{getWinnerEmail(winner.ticketId)}</p>
                          <Badge variant="secondary" className="font-mono text-xs mt-1">
                            {getTicketNumber(winner.ticketId)}
                          </Badge>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{getLocationName(winner.locationId)}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-right">
                      <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-green-500/10 text-green-700 font-bold text-base">
                        ${winner.prizeAmount.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell className="py-4 text-right">
                      <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary/10 text-primary font-semibold">
                        ${winner.stationAmount.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{new Date(winner.drawnAt).toLocaleDateString()}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      {winner.claimed ? (
                        <Badge className="bg-green-500/10 text-green-700 border-green-500/30 hover:bg-green-500/20 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
                          Claimed
                        </Badge>
                      ) : (
                        <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/30 hover:bg-yellow-500/20 font-medium">
                          <span className="relative flex h-2 w-2 mr-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                          </span>
                          Pending
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-[300px]">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="h-16 w-16 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center mb-4">
                        <Trophy className="h-8 w-8 text-yellow-600" />
                      </div>
                      <p className="text-lg font-medium mb-1">No winners yet</p>
                      <p className="text-sm text-muted-foreground max-w-sm">
                        Winners will appear here after campaigns are completed and winners are drawn.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Lucky Draw Modal */}
      {selectedLocation && eligibleTickets.length > 0 && (
        <LuckyDrawModal
          open={luckyDrawOpen}
          onOpenChange={setLuckyDrawOpen}
          location={selectedLocation}
          eligibleTickets={eligibleTickets}
          onDrawComplete={handleDrawComplete}
          onClose={() => {
            setLuckyDrawOpen(false);
            setLocationToDraw(null);
          }}
        />
      )}

      {/* Draw Winner Result Modal */}
      {drawnWinner && (
        <DrawWinnerModal
          open={drawModalOpen}
          onOpenChange={setDrawModalOpen}
          winner={drawnWinner.winner}
          winningTicket={drawnWinner.winningTicket}
          location={drawnWinner.location}
          onClose={() => {
            setDrawModalOpen(false);
            setDrawnWinner(null);
            setLocationToDraw(null);
          }}
        />
      )}
    </div>
  );
}
