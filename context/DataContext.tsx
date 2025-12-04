"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { Location, Ticket, Winner } from "@/lib/types";
import { mockLocations, mockTickets, mockWinners } from "@/lib/mock-data";

interface DataContextType {
  locations: Location[];
  tickets: Ticket[];
  winners: Winner[];
  getLocations: () => Location[];
  getLocationById: (id: string) => Location | undefined;
  addLocation: (data: Omit<Location, "id" | "createdAt" | "updatedAt">) => Location;
  updateLocation: (id: string, data: Partial<Location>) => Location | null;
  deleteLocation: (id: string) => boolean;
  getTickets: (locationId?: string) => Ticket[];
  addTicket: (data: Omit<Ticket, "id" | "ticketNumber" | "purchasedAt" | "isWinner">) => Ticket;
  drawWinner: (locationId: string) => Winner | null;
  getWinners: () => Winner[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [locations, setLocations] = useState<Location[]>(mockLocations);
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [winners, setWinners] = useState<Winner[]>(mockWinners);

  const getLocations = useCallback(() => {
    return locations;
  }, [locations]);

  const getLocationById = useCallback(
    (id: string) => {
      return locations.find((loc) => loc.id === id);
    },
    [locations]
  );

  const addLocation = useCallback(
    (data: Omit<Location, "id" | "createdAt" | "updatedAt">) => {
      const now = new Date().toISOString().split("T")[0];
      const newLocation: Location = {
        ...data,
        id: `loc-${String(locations.length + 1).padStart(3, "0")}`,
        createdAt: now,
        updatedAt: now,
      };
      setLocations((prev) => [...prev, newLocation]);
      return newLocation;
    },
    [locations.length]
  );

  const updateLocation = useCallback(
    (id: string, data: Partial<Location>) => {
      setLocations((prev) => {
        const index = prev.findIndex((loc) => loc.id === id);
        if (index === -1) return prev;
        const updated = {
          ...prev[index],
          ...data,
          updatedAt: new Date().toISOString().split("T")[0],
        };
        const newLocations = [...prev];
        newLocations[index] = updated;
        return newLocations;
      });
      const updated = locations.find((loc) => loc.id === id);
      return updated ? { ...updated, ...data } : null;
    },
    [locations]
  );

  const deleteLocation = useCallback((id: string) => {
    setLocations((prev) => prev.filter((loc) => loc.id !== id));
    return true;
  }, []);

  const getTickets = useCallback(
    (locationId?: string) => {
      if (locationId) {
        return tickets.filter((ticket) => ticket.locationId === locationId);
      }
      return tickets;
    },
    [tickets]
  );

  const addTicket = useCallback(
    (data: Omit<Ticket, "id" | "ticketNumber" | "purchasedAt" | "isWinner">) => {
      const year = new Date().getFullYear();
      const ticketCount = tickets.length + 1;
      const ticketNumber = `FSR-${year}-${String(ticketCount).padStart(5, "0")}`;

      const newTicket: Ticket = {
        ...data,
        id: `tkt-${String(tickets.length + 1).padStart(3, "0")}`,
        ticketNumber,
        purchasedAt: new Date().toISOString(),
        isWinner: false,
      };

      setTickets((prev) => [...prev, newTicket]);

      // Update location's currentAmount
      setLocations((prev) => {
        return prev.map((loc) => {
          if (loc.id === data.locationId) {
            return {
              ...loc,
              currentAmount: loc.currentAmount + data.purchaseAmount,
            };
          }
          return loc;
        });
      });

      return newTicket;
    },
    [tickets]
  );

  const drawWinner = useCallback(
    (locationId: string) => {
      const location = locations.find((loc) => loc.id === locationId);
      if (!location || location.status !== "COMPLETED") {
        return null;
      }

      const locationTickets = tickets.filter(
        (ticket) => ticket.locationId === locationId && !ticket.isWinner
      );

      if (locationTickets.length === 0) {
        return null;
      }

      // Randomly select a winner
      const randomIndex = Math.floor(Math.random() * locationTickets.length);
      const winningTicket = locationTickets[randomIndex];

      // Mark ticket as winner
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === winningTicket.id ? { ...ticket, isWinner: true } : ticket
        )
      );

      // Calculate prize amounts (50/50 split)
      const prizeAmount = Math.floor(location.currentAmount / 2);
      const stationAmount = location.currentAmount - prizeAmount;

      const newWinner: Winner = {
        id: `win-${String(winners.length + 1).padStart(3, "0")}`,
        locationId,
        ticketId: winningTicket.id,
        prizeAmount,
        stationAmount,
        drawnAt: new Date().toISOString(),
        claimed: false,
      };

      setWinners((prev) => [...prev, newWinner]);
      return newWinner;
    },
    [locations, tickets, winners.length]
  );

  const getWinners = useCallback(() => {
    return winners;
  }, [winners]);

  const value: DataContextType = {
    locations,
    tickets,
    winners,
    getLocations,
    getLocationById,
    addLocation,
    updateLocation,
    deleteLocation,
    getTickets,
    addTicket,
    drawWinner,
    getWinners,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}

