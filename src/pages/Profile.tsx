import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertCircle, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  getCurrentUser,
  isLoggedIn,
  BookingData,
  getBookingsForUser,
  cancelBooking,
  getCanceledBookings,
  formatPrice,
} from "@/lib/auth";

const Profile = () => {
  const loggedIn = isLoggedIn();
  const user = getCurrentUser();

  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [canceled, setCanceled] = useState<BookingData[]>([]);

  const loadHistory = () => {
    if (user?.email) {
      setBookings(getBookingsForUser(user.email));
      setCanceled(getCanceledBookings(user.email));
    }
  };

  useEffect(() => {
    loadHistory();
  }, [user]);

  const handleCancel = (id: string) => {
    if (!user?.email) return;
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      cancelBooking(id, user.email);
      loadHistory();
    }
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center py-12 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-md"
          >
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Login Required</h2>
            <p className="text-muted-foreground mb-6">Please login or register to view your profile.</p>
            <div className="flex gap-3 justify-center">
              <Link to="/login" className="gradient-orange text-accent-foreground font-semibold px-6 py-2.5 rounded-lg shadow-orange hover:opacity-90 transition-all">Login</Link>
              <Link to="/register" className="bg-secondary text-secondary-foreground font-semibold px-6 py-2.5 rounded-lg hover:bg-secondary/80 transition-all">Register</Link>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-bold text-foreground mb-2">Profile</h1>
            <div className="mb-6 p-6 bg-card rounded-2xl shadow-premium border border-border/50">
              <div className="text-lg font-medium text-foreground mb-2">{user?.fullName}</div>
              <div className="text-sm text-muted-foreground">Email: {user?.email}</div>
              <div className="text-sm text-muted-foreground">Phone: {user?.phone}</div>
              {user?.age !== undefined && (
                <div className="text-sm text-muted-foreground">Age: {user.age}</div>
              )}
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Your Bookings</h2>
              {bookings.length === 0 ? (
                <p className="text-sm text-muted-foreground">No active bookings found.</p>
              ) : (
                <div className="space-y-4">
                  {bookings.map((b) => (
                    <div key={b.id} className="p-4 bg-card rounded-lg border border-border flex justify-between items-start">
                      <div className="text-sm">
                        <div>
                          <span className="font-semibold">{b.from}</span> → <span className="font-semibold">{b.to}</span>
                        </div>
                        <div>Date: {b.date}</div>
                        <div>Class: {b.seatClass}</div>
                        <div>Passengers: {b.passengers}</div>
                        <div>Total: {formatPrice(b.price)}</div>
                        <div>PNR: <span className="font-mono">{b.id}</span></div>
                      </div>
                      <button
                        onClick={() => handleCancel(b.id)}
                        className="text-destructive text-sm font-medium hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Cancelled History</h2>
              {canceled.length === 0 ? (
                <p className="text-sm text-muted-foreground">No cancelled bookings.</p>
              ) : (
                <div className="space-y-4">
                  {canceled.map((b) => (
                    <div key={b.id} className="p-4 bg-secondary/20 rounded-lg border border-border text-sm">
                      <div>
                        <span className="font-semibold">{b.from}</span> → <span className="font-semibold">{b.to}</span>
                      </div>
                      <div>Date: {b.date}</div>
                      <div>PNR: <span className="font-mono">{b.id}</span></div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
