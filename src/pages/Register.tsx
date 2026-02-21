import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, CheckCircle, AlertCircle } from "lucide-react";
import { registerUser } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", age: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email is required";
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = "Valid 10-digit Indian mobile number required";
    if (!form.age || isNaN(Number(form.age)) || Number(form.age) < 0) e.age = "Please enter a valid age";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!validate()) return;
    const result = registerUser({ fullName: form.fullName, email: form.email, phone: form.phone, password: form.password, age: form.age ? Number(form.age) : undefined });
    if (result.success) {
      setMessage({ type: "success", text: result.message });
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setMessage({ type: "error", text: result.message });
    }
  };

  const inputClass = (field: string) =>
    `w-full px-4 py-3 rounded-lg bg-secondary text-foreground text-sm border transition-all outline-none ${errors[field] ? "border-destructive focus:ring-destructive" : "border-border focus:ring-accent"
    } focus:ring-2`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-card rounded-2xl shadow-premium p-8 border border-border/50">
            <h1 className="text-2xl font-bold text-foreground mb-1">Create Account</h1>
            <p className="text-sm text-muted-foreground mb-6">Join Yellow Flash to start booking</p>

            {message && (
              <div className={`flex items-center gap-2 p-3 rounded-lg mb-4 text-sm font-medium ${message.type === "success" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                }`}>
                {message.type === "success" ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Full Name</label>
                <input type="text" placeholder="Full Name" className={inputClass("fullName")} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
                {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Email</label>
                <input type="email" placeholder="Enter email address" className={inputClass("email")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Phone Number</label>
                <input type="tel" placeholder="Enter phone number" className={inputClass("phone")} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Age</label>
                <input type="number" placeholder="Your age" className={inputClass("age")} value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
                {errors.age && <p className="text-xs text-destructive mt-1">{errors.age}</p>}
              </div>
              <div className="relative">
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Password</label>
                <input type={showPass ? "text" : "password"} placeholder="Min. 6 characters" className={inputClass("password")} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-8 text-muted-foreground hover:text-foreground">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                {errors.password && <p className="text-xs text-destructive mt-1">{errors.password}</p>}
              </div>
              <div className="relative">
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wider">Confirm Password</label>
                <input type={showConfirm ? "text" : "password"} placeholder="Re-enter password" className={inputClass("confirmPassword")} value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-8 text-muted-foreground hover:text-foreground">
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                {errors.confirmPassword && <p className="text-xs text-destructive mt-1">{errors.confirmPassword}</p>}
              </div>
              <button type="submit" className="w-full gradient-orange text-accent-foreground font-semibold py-3 rounded-lg shadow-orange hover:opacity-90 transition-all">
                Create Account
              </button>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Already have an account?{" "}
              <Link to="/login" className="text-accent font-semibold hover:underline">Login</Link>
            </p>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default Register;
