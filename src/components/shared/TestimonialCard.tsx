import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export const TestimonialCard = ({ name, role, text, rating }: TestimonialCardProps) => {
  return (
    <div className="glass-card p-8 rounded-2xl relative h-full flex flex-col justify-between">
      <div>
        <div className="flex space-x-1 mb-6 text-secondary">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} fill={i < rating ? "currentColor" : "none"} strokeWidth={1} />
          ))}
        </div>
        <p className="text-muted-foreground text-lg italic leading-relaxed mb-8">
          "{text}"
        </p>
      </div>
      <div>
        <h4 className="text-foreground font-display font-semibold text-lg">{name}</h4>
        <p className="text-primary text-sm uppercase tracking-wider mt-1">{role}</p>
      </div>
    </div>
  );
};
