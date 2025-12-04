"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useData } from "@/context/DataContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Ticket, DollarSign, Users, Filter, X, Calendar, Mail, User } from "lucide-react";

function TicketsContent() {
  const searchParams = useSearchParams();
  const locationFilter = searchParams.get("location");
  const { getTickets, getLocations } = useData();
  const allTickets = getTickets();
  const locations = getLocations();
  const [selectedLocation, setSelectedLocation] = useState(locationFilter || "all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTickets = useMemo(() => {
    let filtered = allTickets;

    if (selectedLocation !== "all") {
      filtered = filtered.filter((ticket) => ticket.locationId === selectedLocation);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (ticket) =>
          ticket.buyerName.toLowerCase().includes(query) ||
          ticket.buyerEmail.toLowerCase().includes(query) ||
          ticket.ticketNumber.toLowerCase().includes(query)
      );
    }

    return filtered.sort(
      (a, b) => new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime()
    );
  }, [allTickets, selectedLocation, searchQuery]);

  const getLocationName = (locationId: string) => {
    const location = locations.find((loc) => loc.id === locationId);
    return location ? location.name : "Unknown";
  };

  const totalRevenue = filteredTickets.reduce((sum, t) => sum + t.purchaseAmount, 0);
  const uniqueBuyers = new Set(filteredTickets.map(t => t.buyerEmail)).size;

  const clearFilters = () => {
    setSelectedLocation("all");
    setSearchQuery("");
  };

  const hasFilters = selectedLocation !== "all" || searchQuery !== "";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">All Tickets</h1>
        <p className="text-muted-foreground">
          View and manage all ticket purchases across campaigns
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
              <Ticket className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-3xl font-bold">{filteredTickets.length}</p>
              <p className="text-sm text-muted-foreground">Total Tickets</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/10 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-3xl font-bold">${totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/10 flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-3xl font-bold">{uniqueBuyers}</p>
              <p className="text-sm text-muted-foreground">Unique Buyers</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, or ticket number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full sm:w-[280px] h-11">
                <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {locations.map((location) => (
                  <SelectItem key={location.id} value={location.id}>
                    {location.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {hasFilters && (
              <Button variant="ghost" onClick={clearFilters} className="h-11 px-3">
                <X className="h-4 w-4 mr-2" />
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tickets Table */}
      <Card className="border shadow-sm overflow-hidden">
        <CardHeader className="border-b bg-muted/30 py-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Ticket Records</CardTitle>
              <CardDescription>
                Showing {filteredTickets.length} of {allTickets.length} tickets
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="font-semibold text-foreground h-12">Ticket #</TableHead>
                <TableHead className="font-semibold text-foreground h-12">Buyer</TableHead>
                <TableHead className="font-semibold text-foreground h-12">Location</TableHead>
                <TableHead className="font-semibold text-foreground h-12 text-right">Amount</TableHead>
                <TableHead className="font-semibold text-foreground h-12">Purchase Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTickets.length > 0 ? (
                filteredTickets.map((ticket, index) => (
                  <TableRow 
                    key={ticket.id} 
                    className={`
                      hover:bg-muted/50 transition-colors
                      ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}
                    `}
                  >
                    <TableCell className="py-4">
                      <Badge variant="secondary" className="font-mono text-xs px-3 py-1">
                        {ticket.ticketNumber}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-orange-500/20 flex items-center justify-center text-sm font-semibold text-primary">
                          {ticket.buyerName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                        </div>
                        <div>
                          <p className="font-medium">{ticket.buyerName}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {ticket.buyerEmail}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <p className="text-sm font-medium">{getLocationName(ticket.locationId)}</p>
                    </TableCell>
                    <TableCell className="py-4 text-right">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/10 text-green-700 font-semibold text-sm">
                        ${ticket.purchaseAmount}
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">{new Date(ticket.purchasedAt).toLocaleDateString()}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(ticket.purchasedAt).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-[300px]">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                        <Ticket className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <p className="text-lg font-medium mb-1">No tickets found</p>
                      <p className="text-sm text-muted-foreground max-w-sm">
                        {hasFilters 
                          ? "Try adjusting your filters to find what you're looking for."
                          : "Tickets will appear here once customers make purchases."}
                      </p>
                      {hasFilters && (
                        <Button variant="outline" onClick={clearFilters} className="mt-4">
                          Clear all filters
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}

export default function TicketsPage() {
  return (
    <Suspense fallback={
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">All Tickets</h1>
          <p className="text-muted-foreground">
            View and manage all ticket purchases across campaigns
          </p>
        </div>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <TicketsContent />
    </Suspense>
  );
}
