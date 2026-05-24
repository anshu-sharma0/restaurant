import { motion } from "framer-motion";
import { restaurantData } from "@/data/restaurantData";
import { SectionHeading } from "@/components/shared/SectionHeading";

const About = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        
        {/* Story Section */}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionHeading 
                title="Our Story" 
                subtitle="A Journey of Taste" 
                align="left" 
              />
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                {restaurantData.about.story}
              </p>
              <div className="flex gap-4 mt-8">
                <div className="text-center p-4 bg-secondary-dark rounded-xl border border-border flex-1">
                  <h4 className="text-3xl font-display text-secondary mb-1">2024</h4>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Established</p>
                </div>
                <div className="text-center p-4 bg-secondary-dark rounded-xl border border-border flex-1">
                  <h4 className="text-3xl font-display text-primary mb-1">3</h4>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Michelin Stars</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] rounded-2xl overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Restaurant Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
            </motion.div>
          </div>
        </section>

        {/* Chef Section */}
        <section className="mb-24 bg-secondary-dark p-8 md:p-16 rounded-3xl border border-border/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt={restaurantData.about.chefName}
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <SectionHeading 
                title={`Meet ${restaurantData.about.chefName}`} 
                subtitle="The Visionary" 
                align="left" 
              />
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                {restaurantData.about.chefIntro}
              </p>
              <blockquote className="border-l-4 border-primary pl-6 py-2 mt-8 text-xl font-display italic text-foreground bg-gradient-to-r from-primary/10 to-transparent">
                "{restaurantData.about.philosophy}"
              </blockquote>
            </motion.div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;
