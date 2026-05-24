export const restaurantData = {
  name: "Moti Mahal",
  tagline: "A Symphony of Flavors",
  heroText: "Experience culinary excellence in every bite. Where tradition meets modern gastronomy.",
  about: {
    story: "Moti Mahal is a place where every meal tells a story. Rooted in family tradition and perfected over years of dedication, our restaurant offers a culinary experience that warms the soul. We believe in honest cooking, quality ingredients, and the joy of sharing good food with loved ones.",
    chefName: "Siddharth Sharma",
    chefIntro: "Chef Siddharth brings a worldly perspective to his creations. His signature style blends classical French techniques with modern, vibrant flavors.",
    philosophy: "To create art on a plate while respecting the natural essence of the ingredients.",
  },
  highlights: [
    { title: "Premium Ingredients", description: "Sourced locally and globally for the highest quality." },
    { title: "Award Winning Chef", description: "Led by internationally acclaimed Chef Siddharth." },
    { title: "Curated Wine List", description: "Over 500 labels carefully selected by our sommelier." },
    { title: "Elegant Atmosphere", description: "Designed to provide a luxurious and intimate dining experience." }
  ],
  menuCategories: [
    { id: "starters", name: "Starters" },
    { id: "main-course", name: "Main Course" },
    { id: "desserts", name: "Desserts" },
    { id: "drinks", name: "Drinks" },
  ],
  menuItems: [
    {
      id: "1",
      category: "starters",
      name: "Wagyu Beef Tartare",
      description: "Hand-cut wagyu, quail egg, truffle emulsion, toasted brioche",
      price: 28,
      image: "https://images.unsplash.com/photo-1544025162-81111420d4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      isSpecial: true
    },
    {
      id: "2",
      category: "starters",
      name: "Seared Scallops",
      description: "Hokkaido scallops, cauliflower purée, caviar, brown butter",
      price: 24,
      image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "3",
      category: "main-course",
      name: "Duck à l'Orange",
      description: "Dry-aged duck breast, citrus glaze, fondant potatoes, seasonal greens",
      price: 42,
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      isSpecial: true
    },
    {
      id: "4",
      category: "main-course",
      name: "Truffle Risotto",
      description: "Acquerello rice, wild mushrooms, 36-month aged parmesan, fresh black truffle",
      price: 36,
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "5",
      category: "main-course",
      name: "Pan-Roasted Halibut",
      description: "Wild-caught halibut, saffron beurre blanc, asparagus, squid ink tuile",
      price: 45,
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "6",
      category: "desserts",
      name: "Dark Chocolate Sphere",
      description: "Valrhona chocolate, raspberry coulis, gold leaf, vanilla bean ice cream",
      price: 18,
      image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      isSpecial: true
    },
    {
      id: "7",
      category: "desserts",
      name: "Lemon Basil Tart",
      description: "Meyer lemon curd, torched meringue, basil micro-greens",
      price: 15,
      image: "https://images.unsplash.com/photo-1519869325930-281384150729?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "8",
      category: "drinks",
      name: "Smoked Old Fashioned",
      description: "Woodford Reserve, maple syrup, angostura bitters, hickory smoke",
      price: 22,
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ],
  testimonials: [
    {
      name: "Eleanor Richards",
      role: "Food Critic",
      text: "Moti Mahal offers an unforgettable culinary journey. Every dish is a masterpiece of flavor and presentation.",
      rating: 5
    },
    {
      name: "James Sterling",
      role: "Regular Guest",
      text: "The attention to detail here is unmatched. From the service to the ambience, it's truly a premium experience.",
      rating: 5
    },
    {
      name: "Sophie Laurent",
      role: "Sommelier",
      text: "Their wine pairing is exquisite. The sommelier deeply understands how to elevate each course.",
      rating: 5
    }
  ],
  contact: {
    address: "123 Culinary Boulevard, Food District, NY 10001",
    phone: "+1 (555) 123-4567",
    email: "reservations@laura-restaurant.com",
    openingHours: [
      { days: "Mon - Thu", hours: "5:30 PM - 10:00 PM" },
      { days: "Fri - Sat", hours: "5:00 PM - 11:30 PM" },
      { days: "Sunday", hours: "Closed" }
    ],
    social: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      twitter: "https://twitter.com"
    }
  }
};
