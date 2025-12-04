export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  description: string;
  imageUrl: string;
  targetAmount: number;
  currentAmount: number;
  ticketPrice: number;
  status: "ACTIVE" | "PAUSED" | "COMPLETED" | "CANCELLED";
  drawDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  locationId: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone?: string;
  purchaseAmount: number;
  purchasedAt: string;
  isWinner: boolean;
}

export interface Winner {
  id: string;
  locationId: string;
  ticketId: string;
  prizeAmount: number;
  stationAmount: number;
  drawnAt: string;
  claimed: boolean;
}

