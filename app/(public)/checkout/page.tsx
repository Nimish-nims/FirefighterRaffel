"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useData } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

interface PendingPurchase {
  locationId: string;
  locationName: string;
  quantity: number;
  ticketPrice: number;
  total: number;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { getLocationById, addTicket } = useData();
  const [purchase, setPurchase] = useState<PendingPurchase | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("pendingPurchase");
    if (!stored) {
      router.push("/locations");
      return;
    }
    setPurchase(JSON.parse(stored));
  }, [router]);

  if (!purchase) {
    return null;
  }

  const location = getLocationById(purchase.locationId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!acceptedTerms) {
      toast.error("Please accept the terms and conditions");
      return;
    }

    if (!formData.name || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Generate tickets
      const ticketNumbers: string[] = [];
      for (let i = 0; i < purchase.quantity; i++) {
        const ticket = addTicket({
          locationId: purchase.locationId,
          buyerName: formData.name,
          buyerEmail: formData.email,
          buyerPhone: formData.phone || undefined,
          purchaseAmount: purchase.total,
        });
        ticketNumbers.push(ticket.ticketNumber);
      }

      // Store ticket numbers for confirmation page
      sessionStorage.setItem(
        "purchaseConfirmation",
        JSON.stringify({
          ticketNumbers,
          locationName: purchase.locationName,
          quantity: purchase.quantity,
          total: purchase.total,
          buyerName: formData.name,
          buyerEmail: formData.email,
          drawDate: location?.drawDate,
        })
      );

      // Clear pending purchase
      sessionStorage.removeItem("pendingPurchase");

      toast.success("Purchase completed successfully!");
      router.push("/confirmation");
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error("Purchase error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Campaign</p>
                <p className="font-medium">{purchase.locationName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tickets</p>
                <p className="font-medium">
                  {purchase.quantity} × ${purchase.ticketPrice} = $
                  {purchase.total.toLocaleString()}
                </p>
              </div>
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold">
                    ${purchase.total.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="pt-4 border-t text-xs text-muted-foreground space-y-1">
                <p>50% goes to the prize pool</p>
                <p>50% goes to the fire station</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Buyer Information Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Buyer Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone (Optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={acceptedTerms}
                    onCheckedChange={(checked) =>
                      setAcceptedTerms(checked === true)
                    }
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    I agree to the terms and conditions and understand this is a
                    prototype with no real payment processing.
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Complete Purchase"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

