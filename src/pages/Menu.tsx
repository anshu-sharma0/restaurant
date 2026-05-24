import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { restaurantData } from "@/data/restaurantData";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MenuCard } from "@/components/shared/MenuCard";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(restaurantData.menuCategories[0].id);

  const filteredItems = restaurantData.menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Our Menu"
          subtitle="Discover Our Culinary Offerings"
        />

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {restaurantData.menuCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full uppercase tracking-wider text-sm font-semibold transition-all duration-300 ${activeCategory === category.id
                ? "bg-primary text-white shadow-[0_0_15px_rgba(230,57,70,0.5)]"
                : "bg-transparent text-muted-foreground border border-border hover:border-primary hover:text-primary"
                }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <motion.div layout className="min-h-[600px]">
          <AnimatePresence mode="popLayout">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="h-full"
                >
                  <MenuCard {...item} />
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Menu;
