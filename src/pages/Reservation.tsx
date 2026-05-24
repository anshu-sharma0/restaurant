import { motion } from "framer-motion";
import { restaurantData } from "@/data/restaurantData";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    requests: ""
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setIsSubmitted(true), 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Make a Reservation" 
          subtitle="Join Us for an Unforgettable Evening"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 max-w-6xl mx-auto">
          
          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-10 rounded-2xl relative"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                  <div className="w-10 h-10 bg-primary rounded-full text-white flex items-center justify-center">
                    ✓
                  </div>
                </div>
                <h3 className="text-3xl font-display text-white mb-4">Request Sent</h3>
                <p className="text-muted-foreground">
                  Thank you, {formData.name}. We have received your reservation request for {formData.date} at {formData.time}. We will contact you shortly to confirm.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-primary uppercase tracking-widest text-sm hover:text-white transition-colors"
                >
                  Make another reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-muted-foreground">Name</label>
                    <input 
                      required
                      type="text" 
                      name="name"
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-border py-2 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-muted-foreground">Phone</label>
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-border py-2 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
                  <input 
                    required
                    type="email" 
                    name="email"
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-border py-2 text-white focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-muted-foreground">Date</label>
                    <input 
                      required
                      type="date" 
                      name="date"
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-border py-2 text-white focus:outline-none focus:border-primary transition-colors [color-scheme:dark]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-muted-foreground">Time</label>
                    <select 
                      required
                      name="time"
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-border py-2 text-white focus:outline-none focus:border-primary transition-colors [&>option]:bg-background"
                    >
                      <option value="">Select</option>
                      <option value="17:30">5:30 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="18:30">6:30 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="20:30">8:30 PM</option>
                      <option value="21:00">9:00 PM</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-muted-foreground">Guests</label>
                    <select 
                      name="guests"
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-border py-2 text-white focus:outline-none focus:border-primary transition-colors [&>option]:bg-background"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>{num} Person{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-muted-foreground">Special Requests</label>
                  <textarea 
                    name="requests"
                    onChange={handleChange}
                    rows={3}
                    className="w-full bg-transparent border-b border-border py-2 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Allergies, anniversaries, etc."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary text-white py-4 mt-4 font-semibold uppercase tracking-wider hover:bg-white hover:text-primary transition-colors"
                >
                  Request Reservation
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-10"
          >
            <div>
              <h3 className="text-3xl font-display text-white mb-6">Get in Touch</h3>
              <p className="text-muted-foreground mb-8">
                For parties larger than 8 or special events, please contact us directly.
              </p>
              
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-secondary-dark rounded-full flex items-center justify-center shrink-0 mr-4 border border-border">
                    <MapPin className="text-primary" size={20} />
                  </div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Address</h5>
                    <p className="text-muted-foreground">{restaurantData.contact.address}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-secondary-dark rounded-full flex items-center justify-center shrink-0 mr-4 border border-border">
                    <Phone className="text-primary" size={20} />
                  </div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Phone</h5>
                    <p className="text-muted-foreground">{restaurantData.contact.phone}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-secondary-dark rounded-full flex items-center justify-center shrink-0 mr-4 border border-border">
                    <Mail className="text-primary" size={20} />
                  </div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Email</h5>
                    <p className="text-muted-foreground">{restaurantData.contact.email}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-secondary-dark rounded-full flex items-center justify-center shrink-0 mr-4 border border-border">
                    <Clock className="text-primary" size={20} />
                  </div>
                  <div>
                    <h5 className="text-white font-medium mb-1">Hours</h5>
                    {restaurantData.contact.openingHours.map((schedule, idx) => (
                      <p key={idx} className="text-muted-foreground">
                        {schedule.days}: {schedule.hours}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Map Placeholder */}
            <div className="h-64 bg-secondary-dark rounded-2xl border border-border overflow-hidden relative group">
              <div className="absolute inset-0 bg-background/50 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <a href={`https://maps.google.com/?q=${restaurantData.contact.address}`} target="_blank" rel="noreferrer" className="text-primary font-semibold uppercase tracking-wider bg-background px-6 py-2 rounded-full shadow-lg border border-border">
                  Open in Maps
                </a>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Map Location" 
                className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default Reservation;
