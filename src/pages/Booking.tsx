import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, X, Train, Calendar, Users, Armchair } from "lucide-react";
import { INDIAN_STATIONS, SEAT_CLASSES, isLoggedIn, getCurrentUser, saveBooking, formatPrice, searchTrains, TrainOption } from "@/lib/auth";
import QRCode from "react-qr-code";
import jsPDF from "jspdf";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const [from, setFrom] = useState(searchParams.get("from") || "");
  const [to, setTo] = useState(searchParams.get("to") || "");
  const [date, setDate] = useState(searchParams.get("date") || "");
  const [passengers, setPassengers] = useState(1);
  const [seatClass, setSeatClass] = useState("sleeper");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showModal, setShowModal] = useState(false);
  const [bookingResult, setBookingResult] = useState<any>(null);
  const [showPayment, setShowPayment] = useState(false); // new state to display QR codes before confirmation
  const [paymentVerifying, setPaymentVerifying] = useState(false);
  const [paymentVerified, setPaymentVerified] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState("");
  const [showVerifyForm, setShowVerifyForm] = useState(false);
  const [txnId, setTxnId] = useState("");
  const [paidTo, setPaidTo] = useState("prakashramuvasuki@okhdfcbank");
  const [sendingTicket, setSendingTicket] = useState(false);
  const loggedIn = isLoggedIn();

  const selectedClass = SEAT_CLASSES.find((c) => c.value === seatClass);
  const basePrice = 800 + Math.random() * 200; // simulated
  const totalPrice = Math.round(basePrice * (selectedClass?.multiplier || 1) * passengers);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!from) e.from = "Select origin station";
    if (!to) e.to = "Select destination station";
    if (from === to && from) e.to = "Destination must be different from origin";
    if (!date) e.date = "Select travel date";
    if (passengers < 1 || passengers > 6) e.passengers = "1-6 passengers allowed";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const [availableTrains, setAvailableTrains] = useState<TrainOption[]>([]);
  const [selectedTrain, setSelectedTrain] = useState<TrainOption | null>(null);

  useEffect(() => {
    if (from && to && date) {
      const results = searchTrains(from, to, date);
      setAvailableTrains(results);
      // if a trainId param exists, try to select it
      const tid = searchParams.get('trainId');
      if (tid) {
        const found = results.find((r) => r.id === tid);
        if (found) setSelectedTrain(found);
      }
    }
  }, [from, to, date]);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // instead of immediately saving, show payment QR codes first
    setShowPayment(true);
  };

  // called after user scans code and confirms payment
  const finalizeBooking = () => {
    const user = getCurrentUser();
    const result = saveBooking({
      from, to, date, passengers, seatClass: selectedClass?.label || seatClass,
      price: totalPrice, userEmail: user?.email || "", userPhone: user?.phone || "",
    });
    setBookingResult(result);
    setShowModal(true);
    setShowPayment(false);
  };

  const generateTicketPdf = (result: any) => {
    // create a simple ticket layout similar to provided sample
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 40;

    // header
    doc.setFillColor(250, 250, 250);
    doc.rect(20, 20, pageWidth - 40, 60, 'F');
    doc.setFontSize(18);
    doc.setTextColor(40, 40, 40);
    doc.text('Yellow Flash - E-Ticket', 40, y + 18);
    doc.setFontSize(10);
    doc.text(`PNR: ${result.id}`, pageWidth - 120, y + 18);
    y += 50;

    // journey details box
    doc.setDrawColor(220, 220, 220);
    doc.roundedRect(30, y, pageWidth - 60, 120, 6, 6);
    const leftCol = 50;
    let innerY = y + 20;
    doc.setFontSize(11);
    doc.text('Route:', leftCol, innerY);
    doc.setFont(undefined, 'bold');
    doc.text(`${result.from} → ${result.to}`, leftCol + 80, innerY);
    doc.setFont(undefined, 'normal');
    innerY += 18;
    doc.text('Date:', leftCol, innerY);
    doc.setFont(undefined, 'bold');
    doc.text(`${result.date}`, leftCol + 80, innerY);
    innerY += 18;
    doc.setFont(undefined, 'normal');
    doc.text('Class:', leftCol, innerY);
    doc.setFont(undefined, 'bold');
    doc.text(`${result.seatClass}`, leftCol + 80, innerY);
    innerY += 18;
    doc.setFont(undefined, 'normal');
    doc.text('Passengers:', leftCol, innerY);
    doc.setFont(undefined, 'bold');
    doc.text(`${result.passengers}`, leftCol + 80, innerY);
    innerY += 18;
    doc.setFont(undefined, 'normal');
    doc.text('Total:', leftCol, innerY);
    doc.setFont(undefined, 'bold');
    doc.text(`₹${result.price}`, leftCol + 80, innerY);

    y += 140;

    // footer note
    doc.setFontSize(10);
    doc.setTextColor(110, 110, 110);
    doc.text('This is an electronic ticket. Please carry a valid photo ID during travel.', 40, y);

    return doc.output('blob');
  };

  const sendTicket = async (result: any) => {
    try {
      setSendingTicket(true);
      const pdfBlob = generateTicketPdf(result);

      // endpoint configured in Vite env: VITE_TICKET_ENDPOINT
      const endpoint = import.meta.env.VITE_TICKET_ENDPOINT || "";
      const email = result.userEmail || "";
      const phone = result.userPhone || "";

      if (endpoint) {
        const fd = new FormData();
        fd.append("ticket", pdfBlob, `${result.id || "ticket"}.pdf`);
        fd.append("email", email);
        fd.append("phone", phone);
        fd.append("pnr", result.id || "");
        const res = await fetch(endpoint, { method: "POST", body: fd });
        if (!res.ok) throw new Error("Failed to send ticket");
      } else {
        // fallback: download PDF locally so user can attach/send manually
        const url = URL.createObjectURL(pdfBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${result.id || "ticket"}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSendingTicket(false);
    }
  };

  const verifyPayment = () => {
    // brief validation and mock verification
    if (showVerifyForm) {
      // require txn id for traceability
      if (!txnId || txnId.trim().length < 3) {
        setPaymentMessage("Please enter a valid transaction id to continue.");
        return;
      }
    }

    setPaymentVerifying(true);
    setPaymentMessage("Verifying payment...");
    // simulate async verification (replace with real API call in production)
    setTimeout(() => {
      const expected = 'prakashramuvasuki@okhdfcbank';
      if (paidTo.trim().toLowerCase() !== expected.toLowerCase()) {
        setPaymentVerifying(false);
        setPaymentMessage(`Paid to (${paidTo}) does not match expected payee (${expected}). Please verify and try again.`);
        return;
      }

      setPaymentVerifying(false);
      setPaymentVerified(true);
      setPaymentMessage("Payment confirmed");
      // finalize after short delay so user sees confirmation
      setTimeout(() => {
        finalizeBooking();
        setPaymentMessage("");
        setPaymentVerified(false);
        setShowVerifyForm(false);
        setTxnId("");
      }, 900);
    }, 1600);
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center py-12 px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-md">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Login Required</h2>
            <p className="text-muted-foreground mb-6">Please login or register to book train tickets.</p>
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
            <h1 className="text-3xl font-bold text-foreground mb-1">Book Your Ticket</h1>
            <p className="text-muted-foreground mb-8">Fill in your journey details below</p>

            {/* Available trains (from search) */}
            {availableTrains.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Available Trains</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {availableTrains.map((t) => (
                    <div key={t.id} className={`p-4 rounded-xl border ${selectedTrain?.id === t.id ? 'border-accent' : 'border-border'} bg-card`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold">{t.name}</div>
                          <div className="text-sm text-muted-foreground">{t.depart} → {t.arrive} • {t.duration}</div>
                        </div>
                        <div className="text-right">
                          <button onClick={() => { setSelectedTrain(t); setFrom(from || searchParams.get('from') || ''); setTo(to || searchParams.get('to') || ''); setDate(date || searchParams.get('date') || ''); }} className="bg-accent text-accent-foreground px-3 py-2 rounded-md">Book</button>
                        </div>
                      </div>
                      <div className="mt-3 text-sm">
                        <div className="font-medium">Availability</div>
                        <div className="flex gap-3 mt-2">
                          {t.availability.map((a) => (
                            <div key={a.classValue} className="px-2 py-1 rounded bg-secondary text-xs">
                              {a.classValue.toUpperCase()}: {a.status}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Selected train summary */}
            {selectedTrain && (
              <div className="mb-4 p-4 rounded-lg bg-secondary/30 border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Selected: {selectedTrain.name}</div>
                    <div className="text-sm text-muted-foreground">{selectedTrain.depart} → {selectedTrain.arrive} • {selectedTrain.duration}</div>
                  </div>
                  <div className="text-sm">
                    <div className="text-muted-foreground">Availability</div>
                    <div className="mt-1">
                      {selectedTrain.availability.map(a => (
                        <span key={a.classValue} className="inline-block px-2 py-1 mr-2 rounded bg-card text-xs">{a.classValue.toUpperCase()}: {a.status}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={(e) => e.preventDefault()} className="bg-card rounded-2xl shadow-premium p-6 md:p-8 border border-border/50 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <Train className="w-3.5 h-3.5" /> From
                  </label>
                  <select value={from} onChange={(e) => setFrom(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground text-sm border border-border focus:ring-2 focus:ring-accent outline-none transition-all">
                    <option value="">Select Origin</option>
                    {INDIAN_STATIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.from && <p className="text-xs text-destructive mt-1">{errors.from}</p>}
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <Train className="w-3.5 h-3.5" /> To
                  </label>
                  <select value={to} onChange={(e) => setTo(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground text-sm border border-border focus:ring-2 focus:ring-accent outline-none transition-all">
                    <option value="">Select Destination</option>
                    {INDIAN_STATIONS.filter((s) => s !== from).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.to && <p className="text-xs text-destructive mt-1">{errors.to}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5" /> Travel Date
                  </label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split("T")[0]} className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground text-sm border border-border focus:ring-2 focus:ring-accent outline-none transition-all" />
                  {errors.date && <p className="text-xs text-destructive mt-1">{errors.date}</p>}
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <Users className="w-3.5 h-3.5" /> Passengers
                  </label>
                  <select value={passengers} onChange={(e) => setPassengers(Number(e.target.value))} className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground text-sm border border-border focus:ring-2 focus:ring-accent outline-none transition-all">
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} Passenger{n > 1 ? "s" : ""}</option>)}
                  </select>
                  {errors.passengers && <p className="text-xs text-destructive mt-1">{errors.passengers}</p>}
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">
                    <Armchair className="w-3.5 h-3.5" /> Class
                  </label>
                  <select value={seatClass} onChange={(e) => setSeatClass(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-secondary text-foreground text-sm border border-border focus:ring-2 focus:ring-accent outline-none transition-all">
                    {SEAT_CLASSES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-secondary/70 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Estimated Total</div>
                  <div className="text-2xl font-bold text-foreground">{formatPrice(totalPrice)}</div>
                </div>
                <div className="text-xs text-muted-foreground text-right">
                  {passengers} × {selectedClass?.label}<br />
                  {formatPrice(Math.round(totalPrice / passengers))}/person
                </div>
              </div>

              {/* QR area shown under price when user proceeds to payment */}
              {showPayment && (
                <div className="mt-4 bg-card/30 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-foreground mb-2">Scan to pay</h3>
                  <p className="text-sm text-muted-foreground mb-3">Amount: ₹{totalPrice}</p>
                  <div className="flex justify-center mb-3">
                    <div className="inline-block bg-white p-2 rounded-lg">
                      <QRCode value={`upi://pay?pa=prakashramuvasuki@okhdfcbank&pn=Yellow Flash&am=${totalPrice}`} size={120} />
                    </div>
                  </div>
                  {passengers > 1 && (
                    <div className="mt-3">
                      <p className="text-xs text-muted-foreground mb-2">Or pay per passenger: ₹{Math.round(totalPrice / passengers)} each</p>
                      <div className="flex flex-wrap gap-3 justify-center">
                        {Array.from({ length: passengers }).map((_, idx) => (
                          <div key={idx} className="inline-block bg-white p-2 rounded-lg">
                            <QRCode value={`upi://pay?pa=prakashramuvasuki@okhdfcbank&pn=Yellow Flash&am=${Math.round(totalPrice / passengers)}`} size={72} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* verification status */}
                  {paymentVerifying && <div className="text-sm text-muted-foreground mt-3">Verifying payment…</div>}
                  {paymentVerified && <div className="text-sm text-success mt-3">Payment confirmed</div>}

                  {/* optional verification form where passenger enters transaction id and confirms payee */}
                  {showVerifyForm && (
                    <div className="mt-3 border-t pt-3">
                      <label className="text-xs text-muted-foreground">UPI Transaction ID</label>
                      <input value={txnId} onChange={(e) => setTxnId(e.target.value)} placeholder="e.g. TXN12345" className="w-full mt-1 px-3 py-2 rounded-md bg-secondary border border-border" />
                      <label className="text-xs text-muted-foreground mt-2 block">Paid To (UPI ID)</label>
                      <input value={paidTo} onChange={(e) => setPaidTo(e.target.value)} className="w-full mt-1 px-3 py-2 rounded-md bg-secondary border border-border" />
                      {paymentMessage && <div className="text-xs text-destructive mt-2">{paymentMessage}</div>}
                    </div>
                  )}
                </div>
              )}

              {/* action buttons: proceed to payment, or finalize after payment */}
              {!showPayment ? (
                <button type="button" onClick={handleBook} className="w-full gradient-orange text-accent-foreground font-semibold py-3.5 rounded-lg shadow-orange hover:opacity-90 transition-all text-lg">
                  Proceed to Payment
                </button>
              ) : (
                <>
                  <button type="button" onClick={() => setShowVerifyForm(true)} disabled={paymentVerifying} className="w-full gradient-orange text-accent-foreground font-semibold py-3.5 rounded-lg shadow-orange hover:opacity-90 transition-all text-lg disabled:opacity-60">
                    {paymentVerifying ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin inline-block" />
                        Verifying…
                      </span>
                    ) : (
                      "I've Paid — Confirm Booking"
                    )}
                  </button>
                  <button type="button" onClick={() => setShowPayment(false)} className="mt-2 w-full bg-secondary text-foreground font-semibold py-2 rounded-lg hover:bg-secondary/80 transition-all">
                    Cancel Payment
                  </button>
                </>
              )}
            </form>

          </motion.div>
        </div>
      </div>

      {/* Booking Success Modal */}
      <AnimatePresence>
        {showModal && bookingResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl shadow-2xl p-8 max-w-md w-full relative border border-border/50"
            >
              <button onClick={() => setShowModal(false)} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle className="w-8 h-8 text-success" />
                </motion.div>
                <h2 className="text-2xl font-bold text-foreground mb-1">Booking Confirmed!</h2>
                <p className="text-sm text-muted-foreground mb-6">Your PNR: <span className="font-mono font-bold text-foreground">{bookingResult.id}</span></p>

                <div className="bg-secondary/70 rounded-xl p-4 text-left space-y-2 text-sm mb-6">
                  <div className="flex justify-between"><span className="text-muted-foreground">Route</span><span className="font-medium text-foreground">{bookingResult.from} → {bookingResult.to}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span className="font-medium text-foreground">{bookingResult.date}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Class</span><span className="font-medium text-foreground">{bookingResult.seatClass}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Passengers</span><span className="font-medium text-foreground">{bookingResult.passengers}</span></div>
                  <div className="flex justify-between border-t border-border pt-2"><span className="font-semibold text-foreground">Total</span><span className="font-bold text-accent text-lg">{formatPrice(bookingResult.price)}</span></div>
                </div>

                {/* QR removed from modal per request. Ticket will be sent when done is clicked. */}
                <div className="mb-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Ticket will be sent to: <span className="font-medium text-foreground">{bookingResult.userEmail || "(no email)"}</span></p>
                  {bookingResult.userPhone && (
                    <p className="text-sm text-muted-foreground">Also sending WhatsApp to: <span className="font-medium text-foreground">{bookingResult.userPhone}</span></p>
                  )}
                </div>

                <button
                  onClick={async () => {
                    if (!bookingResult) return setShowModal(false);
                    await sendTicket(bookingResult);
                    setShowModal(false);
                  }}
                  className="gradient-orange text-accent-foreground font-semibold px-8 py-2.5 rounded-lg shadow-orange hover:opacity-90 transition-all"
                >
                  {sendingTicket ? "Sending…" : "Done"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};
export default Booking;
