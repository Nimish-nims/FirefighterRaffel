"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { useData } from "@/context/DataContext";
import { LocationForm } from "@/components/admin/LocationForm";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

export default function EditLocationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getLocationById, updateLocation } = useData();
  const location = getLocationById(id);

  if (!location) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/locations">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Location Not Found</h1>
            <p className="text-muted-foreground">
              The location you&apos;re looking for doesn&apos;t exist.
            </p>
          </div>
        </div>
        <Card className="border-0 shadow-md">
          <CardContent className="p-12 text-center">
            <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground mb-4">
              This location may have been deleted or the URL is incorrect.
            </p>
            <Link href="/admin/locations">
              <Button>Back to Locations</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleSubmit = (
    data: Omit<import("@/lib/types").Location, "id" | "createdAt" | "updatedAt">
  ) => {
    updateLocation(id, data);
    toast.success("Location updated successfully");
    router.push("/admin/locations");
  };

  const handleCancel = () => {
    router.push("/admin/locations");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/locations">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Location</h1>
          <p className="text-muted-foreground">
            Update {location.name}
          </p>
        </div>
      </div>

      <LocationForm
        location={location}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}
