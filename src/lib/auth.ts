// Auth utility for localStorage-based authentication

export interface User {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  age?: number;
}

export interface BookingData {
  id: string;
  from: string;
  to: string;
  date: string;
  passengers: number;
  seatClass: string;
  price: number;
  userEmail: string;
  userPhone?: string;
  bookedAt: string;
}

export const registerUser = (user: User): { success: boolean; message: string } => {
  const users: User[] = JSON.parse(localStorage.getItem("yellowflash_users") || "[]");
  const exists = users.find((u) => u.email === user.email);
  if (exists) return { success: false, message: "Email already registered" };
  users.push(user);
  localStorage.setItem("yellowflash_users", JSON.stringify(users));
  return { success: true, message: "Registration successful!" };
};

export const loginUser = (email: string, password: string): { success: boolean; message: string; user?: User } => {
  const users: User[] = JSON.parse(localStorage.getItem("yellowflash_users") || "[]");
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return { success: false, message: "Invalid email or password" };
  localStorage.setItem("yellowflash_current_user", JSON.stringify(user));
  return { success: true, message: "Login successful!", user };
};

export const logoutUser = () => {
  localStorage.removeItem("yellowflash_current_user");
};

export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem("yellowflash_current_user");
  return data ? JSON.parse(data) : null;
};

export const isLoggedIn = (): boolean => {
  return getCurrentUser() !== null;
};

export const saveBooking = (booking: Omit<BookingData, "id" | "bookedAt">): BookingData => {
  const bookings: BookingData[] = JSON.parse(localStorage.getItem("yellowflash_bookings") || "[]");
  const newBooking: BookingData = {
    ...booking,
    id: "RY" + Date.now().toString(36).toUpperCase(),
    bookedAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  localStorage.setItem("yellowflash_bookings", JSON.stringify(bookings));
  return newBooking;
};

// retrieve active bookings for a user
export const getBookingsForUser = (email: string): BookingData[] => {
  const bookings: BookingData[] = JSON.parse(localStorage.getItem("yellowflash_bookings") || "[]");
  return bookings.filter((b) => b.userEmail === email);
};

// cancel a booking by moving it to cancelled list; returns true if removed
export const cancelBooking = (id: string, email?: string): boolean => {
  const bookings: BookingData[] = JSON.parse(localStorage.getItem("yellowflash_bookings") || "[]");
  const idx = bookings.findIndex((b) => b.id === id && (!email || b.userEmail === email));
  if (idx === -1) return false;
  const [removed] = bookings.splice(idx, 1);
  localStorage.setItem("yellowflash_bookings", JSON.stringify(bookings));
  // add to cancellations
  const canceled: BookingData[] = JSON.parse(localStorage.getItem("yellowflash_cancellations") || "[]");
  canceled.push({ ...removed, bookedAt: new Date().toISOString() });
  localStorage.setItem("yellowflash_cancellations", JSON.stringify(canceled));
  return true;
};

export const getCanceledBookings = (email: string): BookingData[] => {
  const canceled: BookingData[] = JSON.parse(localStorage.getItem("yellowflash_cancellations") || "[]");
  return canceled.filter((b) => b.userEmail === email);
};

export const INDIAN_STATIONS = [
  "New Delhi", "Mumbai Central", "Chennai Central", "Kolkata (Howrah)",
  "Bangalore City", "Hyderabad (Secunderabad)", "Ahmedabad Junction",
  "Pune Junction", "Jaipur Junction", "Lucknow (Charbagh)",
  "Bhopal Junction", "Patna Junction", "Varanasi Junction",
  "Chandigarh", "Goa (Madgaon)", "Kochi (Ernakulam)", "Agra Cantt",
  "Amritsar Junction", "Guwahati", "Thiruvananthapuram Central",
];

export const POPULAR_ROUTES = [
  { from: "New Delhi", to: "Mumbai Central", duration: "16h 35m", price: 1450, trains: 24 },
  { from: "New Delhi", to: "Kolkata (Howrah)", duration: "17h 20m", price: 1350, trains: 18 },
  { from: "Mumbai Central", to: "Chennai Central", duration: "24h 10m", price: 1650, trains: 12 },
  { from: "Bangalore City", to: "Chennai Central", duration: "5h 50m", price: 650, trains: 32 },
  { from: "New Delhi", to: "Jaipur Junction", duration: "4h 45m", price: 450, trains: 28 },
  { from: "Mumbai Central", to: "Pune Junction", duration: "3h 15m", price: 350, trains: 45 },
];

export const SEAT_CLASSES = [
  { value: "general", label: "General (2S)", multiplier: 1 },
  { value: "sleeper", label: "Sleeper (SL)", multiplier: 1.8 },
  { value: "ac3", label: "AC 3 Tier (3A)", multiplier: 2.8 },
  { value: "ac2", label: "AC 2 Tier (2A)", multiplier: 3.8 },
  { value: "ac1", label: "AC First Class (1A)", multiplier: 5.5 },
];

export const formatPrice = (price: number): string => {
  return "₹" + price.toLocaleString("en-IN");
};

export type TrainAvailability = {
  classValue: string;
  status: "Available" | "Waitlist" | "Unavailable";
};

export type TrainOption = {
  id: string;
  name: string;
  depart: string; // time
  arrive: string; // time
  duration: string;
  availability: TrainAvailability[];
};

export const searchTrains = (from: string, to: string, date: string): TrainOption[] => {
  if (!from || !to) return [];
  // generate some deterministic sample trains
  const base = [
    { name: `${from} Express`, depart: '06:30', arrive: '12:30', duration: '6h 0m' },
    { name: `${from}-${to} Intercity`, depart: '09:15', arrive: '15:30', duration: '6h 15m' },
    { name: `${from} Superfast`, depart: '13:00', arrive: '19:10', duration: '6h 10m' },
    { name: `${from} Night Mail`, depart: '22:00', arrive: '04:30', duration: '6h 30m' },
  ];

  return base.map((b, i) => ({
    id: `T-${from}-${to}-${i}-${date}`.replace(/\s+/g, ''),
    name: b.name,
    depart: b.depart,
    arrive: b.arrive,
    duration: b.duration,
    availability: [
      { classValue: 'sleeper', status: i % 3 === 0 ? 'Available' : (i % 3 === 1 ? 'Waitlist' : 'Unavailable') },
      { classValue: 'ac3', status: i % 2 === 0 ? 'Available' : 'Waitlist' },
      { classValue: 'ac2', status: i % 4 === 0 ? 'Available' : 'Unavailable' },
    ],
  }));
};
