"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Ticket, Trophy, Flame } from "lucide-react";
import { Location } from "@/lib/types";

interface TicketSelectorProps {
  location: Location;
  onQuantityChange?: (quantity: number, total: number) => void;
}

export function TicketSelector({
  location,
  onQuantityChange,
}: TicketSelectorProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const total = quantity * location.ticketPrice;
    onQuantityChange?.(quantity, total);
  }, []);

  const handleQuantityChange = (newQuantity: number) => {
    const clamped = Math.max(1, Math.min(10, newQuantity));
    setQuantity(clamped);
    const total = clamped * location.ticketPrice;
    onQuantityChange?.(clamped, total);
  };

  const total = quantity * location.ticketPrice;
  const prizePool = total * 0.5;
  const stationAmount = total * 0.5;

  return (
    <div className="space-y-6">
      {/* Ticket price display */}
      <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-primary/10 to-orange-500/10 border border-primary/20">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/20">
            <Ticket className="h-5 w-5 text-primary" />
          </div>
          <span className="font-medium">Ticket Price</span>
        </div>
        <span className="text-2xl font-bold">${location.ticketPrice}</span>
      </div>

      {/* Quantity selector */}
      <div>
        <label className="text-sm font-medium text-muted-foreground mb-3 block">
          Select Quantity
        </label>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="h-12 w-12 rounded-xl shrink-0"
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
          >
            <Minus className="h-5 w-5" />
          </Button>
          <Input
            type="number"
            min={1}
            max={10}
            value={quantity}
            onChange={(e) =>
              handleQuantityChange(parseInt(e.target.value) || 1)
            }
            className="text-center text-xl font-bold h-12 rounded-xl"
          />
          <Button
            variant="outline"
            size="icon"
            className="h-12 w-12 rounded-xl shrink-0"
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= 10}
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Maximum 10 tickets per purchase
        </p>
      </div>

      {/* Breakdown */}
      <div className="space-y-3 p-4 rounded-xl bg-muted/50 border">
        <div className="flex justify-between items-center">
          <span className="text-muted-foreground">
            {quantity} {quantity !== 1 ? "tickets" : "ticket"} × ${location.ticketPrice}
          </span>
          <span className="font-semibold">${total.toLocaleString()}</span>
        </div>
        <div className="h-px bg-border" />
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-green-600">
              <Trophy className="h-4 w-4" />
              Your potential prize
            </span>
            <span className="font-medium text-green-600">${prizePool.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-primary">
              <Flame className="h-4 w-4" />
              Goes to station
            </span>
            <span className="font-medium text-primary">${stationAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-r from-primary to-orange-500 text-white">
        <span className="text-lg font-semibold">Total</span>
        <span className="text-3xl font-bold">${total.toLocaleString()}</span>
      </div>
    </div>
  );
}
