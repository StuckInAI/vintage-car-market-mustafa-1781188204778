export type CarListing = {
  id: string;
  ownerEmail: string;
  make: string;
  model: string;
  year: number;
  trim: string;
  bodyStyle: string;
  mileage: number;
  price: number;
  vin: string;
  exteriorColor: string;
  interiorColor: string;
  transmission: string;
  drivetrain: string;
  fuelType: string;
  engine: string;
  cylinders: string;
  condition: string;
  titleStatus: string;
  description: string;
  features: string[];
  location: string;
  imageUrl: string;
  createdAt: number;
};

export type Bid = {
  id: string;
  bidderEmail: string;
  amount: number;
  timestamp: number;
};

export type Auction = {
  id: string;
  ownerEmail: string;
  make: string;
  model: string;
  year: number;
  description: string;
  imageUrl: string;
  startingBid: number;
  reservePrice: number;
  durationHours: number;
  startTime: number;
  endTime: number;
  bids: Bid[];
  ended: boolean;
};

export type User = {
  email: string;
  name: string;
  role: 'seller' | 'bidder' | 'both';
};
