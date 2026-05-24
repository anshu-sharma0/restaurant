import { motion } from "framer-motion";

interface MenuCardProps {
  name: string;
  description: string;
  price: number;
  image: string;
  isSpecial?: boolean;
}

export const MenuCard = ({ name, description, price, image, isSpecial }: MenuCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-card group overflow-hidden rounded-xl relative flex flex-col sm:flex-row h-full transition-all duration-300 hover:border-primary/50"
    >
      {isSpecial && (
        <div className="absolute top-4 left-4 z-10 bg-primary text-white text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm shadow-md">
          Chef's Special
        </div>
      )}
      
      <div className="sm:w-1/3 h-48 sm:h-auto relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-0" />
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      
      <div className="p-6 sm:w-2/3 flex flex-col justify-center">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-display font-semibold text-foreground pr-4 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <span className="text-xl font-medium text-secondary shrink-0">${price}</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mt-2">
          {description}
        </p>
      </div>
    </motion.div>
  );
};
