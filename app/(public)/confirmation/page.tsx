"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Calendar } from "lucide-react";
import Link from "next/link";

interface PurchaseConfirmation {
  ticketNumbers: string[];
  locationName: string;
  quantity: number;
  total: number;
  buyerName: string;
  buyerEmail: string;
  drawDate: string;
}

export default function ConfirmationPage() {
  const router = useRouter();
  const [confirmation, setConfirmation] = useState<PurchaseConfirmation | null>(
    null
  );

  useEffect(() => {
    const stored = sessionStorage.getItem("purchaseConfirmation");
    if (!stored) {
      router.push("/locations");
      return;
    }
    setConfirmation(JSON.parse(stored));
  }, [router]);

  if (!confirmation) {
    return null;
  }

  const drawDate = new Date(confirmation.drawDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 mb-4">
          <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-4xl font-bold mb-2">Purchase Confirmed!</h1>
        <p className="text-muted-foreground">
          Thank you for supporting {confirmation.locationName}
        </p>
      </div>

      <Card className="mb-6">
        <CardContent className="p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold mb-4">Your Ticket Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {confirmation.ticketNumbers.map((ticketNumber, index) => (
                <div
                  key={index}
                  className="p-3 border rounded-lg text-center font-mono text-sm bg-muted"
                >
                  {ticketNumber}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Campaign</span>
              <span className="font-medium">{confirmation.locationName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tickets Purchased</span>
              <span className="font-medium">{confirmation.quantity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="font-medium">
                ${confirmation.total.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Buyer</span>
              <span className="font-medium">{confirmation.buyerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium">{confirmation.buyerEmail}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <h3 className="font-semibold mb-1">Draw Date Reminder</h3>
              <p className="text-sm text-muted-foreground">
                The draw for this campaign will take place on{" "}
                <span className="font-medium">{drawDate}</span>. Make sure to
                check back to see if you've won!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Link href="/locations" className="flex-1">
          <Button variant="outline" className="w-full">
            Browse More Campaigns
          </Button>
        </Link>
        <Button
          onClick={() => {
            sessionStorage.removeItem("purchaseConfirmation");
            router.push("/");
          }}
          className="flex-1"
        >
          Return Home
        </Button>
      </div>
    </div>
  );
}

