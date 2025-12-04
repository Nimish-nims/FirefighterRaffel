"use client";

import { useRouter } from "next/navigation";
import { useData } from "@/context/DataContext";
import { LocationForm } from "@/components/admin/LocationForm";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewLocationPage() {
  const router = useRouter();
  const { addLocation } = useData();

  const handleSubmit = (
    data: Omit<import("@/lib/types").Location, "id" | "createdAt" | "updatedAt">
  ) => {
    addLocation(data);
    toast.success("Location added successfully");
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
          <h1 className="text-3xl font-bold tracking-tight">Add New Location</h1>
          <p className="text-muted-foreground">
            Create a new fire station fundraising campaign
          </p>
        </div>
      </div>

      <LocationForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
}
