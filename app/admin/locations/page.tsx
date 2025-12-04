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
import { Progress } from "@/components/ui/progress";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";
import { toast } from "sonner";
import { Pencil, Trash2, Eye, Plus, MapPin, MoreHorizontal, TrendingUp, Calendar, DollarSign, Ticket } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";

export default function LocationsPage() {
  const { getLocations, deleteLocation, getTickets } = useData();
  const locations = getLocations();
  const tickets = getTickets();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [locationToDelete, setLocationToDelete] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    setLocationToDelete(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (locationToDelete) {
      deleteLocation(locationToDelete);
      toast.success("Location deleted successfully");
      setDeleteModalOpen(false);
      setLocationToDelete(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return (
          <Badge className="bg-green-500/10 text-green-700 border-green-500/30 hover:bg-green-500/20 font-medium">
            <span className="relative flex h-2 w-2 mr-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Active
          </Badge>
        );
      case "PAUSED":
        return (
          <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/30 hover:bg-yellow-500/20 font-medium">
            Paused
          </Badge>
        );
      case "COMPLETED":
        return (
          <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/30 hover:bg-blue-500/20 font-medium">
            Completed
          </Badge>
        );
      case "CANCELLED":
        return (
          <Badge variant="destructive" className="font-medium">
            Cancelled
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTicketCount = (locationId: string) => {
    return tickets.filter(t => t.locationId === locationId).length;
  };

  const locationToDeleteData = locationToDelete
    ? locations.find((loc) => loc.id === locationToDelete)
    : null;

  const activeCount = locations.filter(l => l.status === "ACTIVE").length;
  const completedCount = locations.filter(l => l.status === "COMPLETED").length;
  const totalRaised = locations.reduce((sum, l) => sum + l.currentAmount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Locations</h1>
          <p className="text-muted-foreground">
            Manage fire station campaigns and fundraising goals
          </p>
        </div>
        <Link href="/admin/locations/new">
          <Button className="gap-2 shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4" />
            Add Location
          </Button>
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-3xl font-bold">{locations.length}</p>
              <p className="text-sm text-muted-foreground">Total</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/10 flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-3xl font-bold">{activeCount}</p>
              <p className="text-sm text-muted-foreground">Active</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/10 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-3xl font-bold">{completedCount}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-yellow-500/20 to-yellow-500/10 flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-3xl font-bold">${(totalRaised / 1000).toFixed(0)}k</p>
              <p className="text-sm text-muted-foreground">Total Raised</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card className="border shadow-sm overflow-hidden">
        <CardHeader className="border-b bg-muted/30 py-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">All Locations</CardTitle>
              <CardDescription>
                A list of all fire station locations and their campaign status
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="font-semibold text-foreground h-12">Location</TableHead>
                <TableHead className="font-semibold text-foreground h-12">Fundraising</TableHead>
                <TableHead className="font-semibold text-foreground h-12 w-[200px]">Progress</TableHead>
                <TableHead className="font-semibold text-foreground h-12 text-center">Tickets</TableHead>
                <TableHead className="font-semibold text-foreground h-12">Status</TableHead>
                <TableHead className="font-semibold text-foreground h-12 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {locations.length > 0 ? (
                locations.map((location, index) => {
                  const progress = (location.currentAmount / location.targetAmount) * 100;
                  const ticketCount = getTicketCount(location.id);
                  return (
                    <TableRow 
                      key={location.id} 
                      className={`
                        group hover:bg-muted/50 transition-colors
                        ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}
                      `}
                    >
                      <TableCell className="py-4">
                        <div className="flex items-center gap-4">
                          <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                            <Image
                              src={location.imageUrl}
                              alt={location.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-semibold">{location.name}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {location.city}, {location.state}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div>
                          <p className="font-semibold text-lg">${location.currentAmount.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">
                            of ${location.targetAmount.toLocaleString()}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Progress value={progress} className="h-2 flex-1" />
                            <span className="text-sm font-medium w-12 text-right">{progress.toFixed(0)}%</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            ${(location.targetAmount - location.currentAmount).toLocaleString()} to go
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="py-4 text-center">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted">
                          <Ticket className="h-4 w-4 text-muted-foreground" />
                          <span className="font-semibold">{ticketCount}</span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">{getStatusBadge(location.status)}</TableCell>
                      <TableCell className="py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-9 w-9 opacity-70 group-hover:opacity-100 transition-opacity">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <Link href={`/admin/tickets?location=${location.id}`}>
                              <DropdownMenuItem className="cursor-pointer">
                                <Eye className="h-4 w-4 mr-2" />
                                View Tickets
                              </DropdownMenuItem>
                            </Link>
                            <Link href={`/admin/locations/${location.id}/edit`}>
                              <DropdownMenuItem className="cursor-pointer">
                                <Pencil className="h-4 w-4 mr-2" />
                                Edit Location
                              </DropdownMenuItem>
                            </Link>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="cursor-pointer text-destructive focus:text-destructive"
                              onClick={() => handleDelete(location.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-[300px]">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                        <MapPin className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <p className="text-lg font-medium mb-1">No locations found</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Get started by adding your first fire station location.
                      </p>
                      <Link href="/admin/locations/new">
                        <Button className="gap-2">
                          <Plus className="h-4 w-4" />
                          Add Location
                        </Button>
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      <DeleteConfirmModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={confirmDelete}
        title="Delete Location"
        description={
          locationToDeleteData
            ? `Are you sure you want to delete "${locationToDeleteData.name}"? This action cannot be undone.`
            : "Are you sure you want to delete this location?"
        }
      />
    </div>
  );
}
