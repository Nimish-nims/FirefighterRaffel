"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Winner, Ticket, Location } from "@/lib/types";
import { Trophy, PartyPopper, DollarSign, Ticket as TicketIcon, Building2 } from "lucide-react";

interface DrawWinnerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  winner: Winner | null;
  winningTicket: Ticket | null;
  location: Location | null;
  onClose: () => void;
}

export function DrawWinnerModal({
  open,
  onOpenChange,
  winner,
  winningTicket,
  location,
  onClose,
}: DrawWinnerModalProps) {
  if (!winner || !winningTicket || !location) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="text-center pb-2">
          <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-yellow-500/25">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          <DialogTitle className="text-2xl flex items-center justify-center gap-2">
            <PartyPopper className="h-6 w-6 text-yellow-500" />
            Winner Selected!
            <PartyPopper className="h-6 w-6 text-yellow-500 scale-x-[-1]" />
          </DialogTitle>
          <DialogDescription className="text-base">
            Congratulations! A winner has been drawn for <span className="font-semibold">{location.name}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Winner Info */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
            <p className="text-sm font-medium text-muted-foreground mb-1">Winner</p>
            <p className="text-xl font-bold">{winningTicket.buyerName}</p>
            <p className="text-sm text-muted-foreground">{winningTicket.buyerEmail}</p>
          </div>

          {/* Ticket Number */}
          <div className="p-4 rounded-xl bg-muted/50 border">
            <div className="flex items-center gap-2 mb-1">
              <TicketIcon className="h-4 w-4 text-muted-foreground" />
              <p className="text-sm font-medium text-muted-foreground">Winning Ticket</p>
            </div>
            <p className="text-lg font-mono font-bold">{winningTicket.ticketNumber}</p>
          </div>

          {/* Prize Distribution */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-4 w-4 text-green-600" />
                <p className="text-sm font-medium text-muted-foreground">Prize Amount</p>
              </div>
              <p className="text-2xl font-bold text-green-600">
                ${winner.prizeAmount.toLocaleString()}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
              <div className="flex items-center gap-2 mb-1">
                <Building2 className="h-4 w-4 text-blue-600" />
                <p className="text-sm font-medium text-muted-foreground">To Station</p>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                ${winner.stationAmount.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onClose} className="w-full" size="lg">
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
