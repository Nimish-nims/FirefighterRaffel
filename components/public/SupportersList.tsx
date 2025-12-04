"use client";

import { Ticket } from "@/lib/types";
import { Users, Heart, Clock } from "lucide-react";

interface SupportersListProps {
  tickets: Ticket[];
}

export function SupportersList({ tickets }: SupportersListProps) {
  const recentTickets = tickets
    .sort(
      (a, b) =>
        new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime()
    )
    .slice(0, 5);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getTimeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const colors = [
    "bg-gradient-to-br from-primary to-orange-500",
    "bg-gradient-to-br from-blue-500 to-cyan-500",
    "bg-gradient-to-br from-green-500 to-emerald-500",
    "bg-gradient-to-br from-purple-500 to-pink-500",
    "bg-gradient-to-br from-yellow-500 to-orange-500",
  ];

  if (recentTickets.length === 0) {
    return (
      <div>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Recent Supporters
        </h3>
        <div className="text-center py-12 rounded-xl border border-dashed">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground font-medium">No supporters yet</p>
          <p className="text-sm text-muted-foreground mt-1">Be the first to support this campaign!</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Users className="h-5 w-5 text-primary" />
        Recent Supporters
        <span className="text-sm font-normal text-muted-foreground ml-2">
          ({tickets.length} total)
        </span>
      </h3>
      <div className="space-y-3">
        {recentTickets.map((ticket, index) => {
          const ticketCount = Math.floor(ticket.purchaseAmount / 25);
          return (
            <div
              key={ticket.id}
              className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={`h-12 w-12 rounded-xl ${colors[index % colors.length]} flex items-center justify-center shadow-lg`}>
                <span className="text-sm font-bold text-white">
                  {getInitials(ticket.buyerName)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">
                  {ticket.buyerName.split(" ")[0]}
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {getTimeAgo(ticket.purchasedAt)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">
                  {ticketCount} {ticketCount !== 1 ? "tickets" : "ticket"}
                </p>
                <p className="text-sm text-muted-foreground">
                  ${ticket.purchaseAmount}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      {tickets.length > 5 && (
        <p className="text-center text-sm text-muted-foreground mt-4">
          +{tickets.length - 5} more supporters
        </p>
      )}
    </div>
  );
}
