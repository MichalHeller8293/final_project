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

// מה המשתמשת בחרה לסנן ולמיין. כל השדות אופציונליים
export interface TripQuery {
  destination?: string;
  minPrice?: number;
  maxPrice?: number;
  fromDate?: string;
  toDate?: string;
  sortBy?: 'date' | 'price';
  sortDir?: 'asc' | 'desc';
}

// מה ששולחים לשרת בהוספה או בעדכון של טיול
export interface TripData {
  name: string;
  destination: string;
  date: string;
  durationDays: number;
  price: number;
  maxPeople: number;
  description: string | null;
  imageUrl: string | null;
  tagIds: number[];
}