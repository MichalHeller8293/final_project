// הזמנה כמו שהשרת מחזיר אותה (BookingDto)
export interface Booking {
  id: number;
  tripId: number;
  tripName: string;
  destination: string;
  tripDate: string;
  people: number;
  totalPrice: number;
  status: 'Active' | 'Cancelled';
  createdAt: string;
}

// מה ששולחים לשרת בהרשמה לטיול (BookingCreateDto)
export interface BookingData {
  userId: number;
  tripId: number;
  people: number;
}