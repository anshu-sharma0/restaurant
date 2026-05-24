import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { restaurantData } from "@/data/restaurantData";

export const Footer = () => {
  return (
    <footer className="bg-secondary-dark border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-display font-bold text-primary mb-4">
              {restaurantData.name}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {restaurantData.heroText}
            </p>
            <div className="flex space-x-4 pt-4">
              <a href={restaurantData.contact.social.instagram} className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href={restaurantData.contact.social.facebook} className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href={restaurantData.contact.social.twitter} className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/menu" className="text-muted-foreground hover:text-primary transition-colors">Menu</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link></li>
              <li><Link to="/reservation" className="text-muted-foreground hover:text-primary transition-colors">Reservation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-muted-foreground">
              {restaurantData.contact.openingHours.map((schedule, idx) => (
                <li key={idx} className="flex justify-between">
                  <span>{schedule.days}</span>
                  <span className="text-foreground">{schedule.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-primary shrink-0 mt-1" />
                <span>{restaurantData.contact.address}</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-3 text-primary shrink-0" />
                <span>{restaurantData.contact.phone}</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-3 text-primary shrink-0" />
                <span>{restaurantData.contact.email}</span>
              </li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} {restaurantData.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
