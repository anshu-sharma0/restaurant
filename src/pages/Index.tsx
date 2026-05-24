import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { restaurantData } from "@/data/restaurantData";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MenuCard } from "@/components/shared/MenuCard";
import { TestimonialCard } from "@/components/shared/TestimonialCard";

const Index = () => {
  const specialItems = restaurantData.menuItems.filter(item => item.isSpecial).slice(0, 3);
  
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center bg-no-repeat" />
        <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-secondary tracking-[0.3em] uppercase text-sm font-semibold mb-6 block">
              {restaurantData.tagline}
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-6 tracking-tight">
              {restaurantData.name}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
              {restaurantData.heroText}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/reservation"
                className="bg-primary text-white px-8 py-4 rounded-none font-semibold uppercase tracking-wider hover:bg-white hover:text-primary transition-colors w-full sm:w-auto"
              >
                Book a Table
              </Link>
              <Link
                to="/menu"
                className="bg-transparent border border-white text-white px-8 py-4 rounded-none font-semibold uppercase tracking-wider hover:bg-white hover:text-background transition-colors w-full sm:w-auto"
              >
                View Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-secondary-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {restaurantData.highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 border border-border/50 rounded-xl bg-background/50 backdrop-blur-sm"
              >
                <h3 className="text-xl font-display font-semibold text-primary mb-3">
                  {highlight.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Specials Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Chef's Specials" 
            subtitle="Culinary Masterpieces"
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
            {specialItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <MenuCard {...item} />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link 
              to="/menu" 
              className="inline-flex items-center text-primary font-semibold uppercase tracking-wider hover:text-white transition-colors group"
            >
              Explore Full Menu
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-secondary-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeading 
            title="Guest Experiences" 
            subtitle="What They Say"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {restaurantData.testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <TestimonialCard {...testimonial} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
