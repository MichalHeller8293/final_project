export interface Trip {
     id: number;
  name: string;
  destination: string;
  date: string;
  durationDays: number;
  endDate: string;
  price: number;
  maxPeople: number;
  description: string | null;
  imageUrl: string | null;
  tags: string[];
  registeredCount: number;
  availableSeats: number;
  isPast: boolean;
}

export interface TripPage {
  items: Trip[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}