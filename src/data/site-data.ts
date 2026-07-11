/* ===================================================================
   BA HOSPITALITY — Master Data File
   All static content centralized for modularity & future scalability.
   Property-agnostic data at top, property-specific data below.
   =================================================================== */

/* ---------- BRAND (Parent Company) ---------- */
export const brandData = {
  name: "BA Hospitality",
  motto: "Elevating Experiences",
  tagline: "Where Luxury Meets Warm Hospitality",
  description:
    "BA Hospitality is a premium hospitality brand committed to creating meaningful experiences that guests remember long after they leave. From exceptional dining to comfortable stays, every detail is crafted with care.",
  whatsappNumber: "919876543210",
  phone: "+91 98765 43210",
  email: "info@bahospitality.com",
  address: "Hotel Himalayan, Jolly Grant, Dehradun, Uttarakhand 248140, India",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.2!2d77.684!3d30.192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3908d41c7e8a5e4b%3A0x1234567890abcdef!2sJolly%20Grant%2C%20Dehradun%2C%20Uttarakhand%20248140!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=30.192,77.684&destination_place_id=Hotel+Himalayan+Jolly+Grant+Dehradun&travelmode=driving",
  hotelCoords: { lat: 30.192, lng: 77.684 },
  instagramUrl: "https://instagram.com/bahospitality",
  businessHours: {
    restaurant: "11:00 AM – 11:00 PM",
    bar: "12:00 PM – 11:30 PM",
    hotel: "24 Hours",
  },
  socialLinks: {
    instagram: "https://instagram.com/bahospitality",
    facebook: "https://facebook.com/bahospitality",
    whatsapp: "https://wa.me/919876543210",
  },
};

/* ---------- NAVIGATION ---------- */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Hotel Himalayan", href: "/hotel" },
  { label: "Gallery", href: "/gallery" },
  { label: "Founders", href: "/founders" },
  { label: "Contact", href: "/contact" },
];

/* ---------- BRAND STORY ---------- */
export const storyContent = {
  ourStory:
    "BA Hospitality was established with the belief that hospitality is more than providing food, beverages, or accommodation — it's about creating meaningful experiences that guests remember long after they leave. Our journey began with Hotel Himalayan, our first property, where we set out to build a place known for warm hospitality, quality service, memorable events, and genuine guest connections. Every detail, from welcoming guests to organizing live music and open mic nights, reflects our commitment to creating an enjoyable and comfortable experience. As a growing hospitality brand, we understand that success is built through consistency, teamwork, innovation, and a passion for serving people. Every poster we design, every event we organize, every guest we welcome, and every review we receive becomes a part of our story.",
  firstMilestone:
    "The journey of BA Hospitality officially began with the launch of Hotel Himalayan as our first property. Alongside building our hospitality services, we started establishing our digital presence by creating social media platforms, developing our brand identity, planning our website, and building a community through engaging content and memorable guest experiences. Every achievement, no matter how small, marks the beginning of something much bigger.",
  vision:
    "To become a trusted hospitality brand known for exceptional guest experiences, innovative ideas, and heartfelt service while continuously expanding our presence with excellence and integrity.",
  mission: [
    "Deliver memorable guest experiences through outstanding hospitality.",
    "Maintain high standards of quality, cleanliness, and service.",
    "Build lasting relationships with guests, employees, and partners.",
    "Encourage creativity, teamwork, and continuous improvement.",
    "Grow BA Hospitality into a respected and recognizable hospitality brand.",
  ],
  coreValues: [
    { title: "Guest First", description: "Every decision starts with the guest.", icon: "heart" },
    { title: "Excellence", description: "We pursue the highest standards in everything.", icon: "award" },
    { title: "Integrity", description: "Honest, transparent, and ethical in all dealings.", icon: "shield" },
    { title: "Respect", description: "Valuing people, cultures, and perspectives.", icon: "users" },
    { title: "Teamwork", description: "Together we achieve more than alone.", icon: "link" },
    { title: "Innovation", description: "Constantly evolving to stay ahead.", icon: "lightbulb" },
    { title: "Consistency", description: "Reliable quality, every single time.", icon: "check-circle" },
    { title: "Continuous Learning", description: "Growing every day, in every way.", icon: "book-open" },
  ],
  whyChooseUs: [
    { title: "Premium Quality", description: "From ingredients to interiors, we never compromise on quality. Every detail is curated to deliver an exceptional experience." },
    { title: "Warm Hospitality", description: "Genuine care and personal attention make every guest feel valued. Our team treats you like family, not just a customer." },
    { title: "Memorable Experiences", description: "Live music, themed events, and thoughtful touches turn every visit into a lasting memory you'll want to relive." },
    { title: "Strategic Location", description: "Located near Jolly Grant Airport in Dehradun, Hotel Himalayan is easily accessible for both business and leisure travellers." },
    { title: "Future-Ready Brand", description: "BA Hospitality is built to grow. As we expand to new properties, our commitment to excellence remains the same." },
    { title: "Community Driven", description: "We believe in giving back — supporting local artists, sourcing locally, and creating a positive impact in our community." },
  ],
};

/* ---------- PROPERTY: HOTEL HIMALAYAN ---------- */
export const hotelData = {
  name: "Hotel Himalayan",
  tagline: "Your Gateway to Comfort & Elegance",
  location: "Jolly Grant, Dehradun",
  heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80",
  description:
    "Hotel Himalayan is the flagship property of BA Hospitality, strategically located near Jolly Grant Airport in Dehradun. Whether you're travelling for business or leisure, our hotel offers the perfect blend of comfort, luxury, and warm hospitality that makes every stay memorable.",
  facilities: [
    { icon: "wifi", title: "Free Wi-Fi", description: "High-speed internet throughout the property" },
    { icon: "car", title: "Parking", description: "Complimentary valet and self-parking" },
    { icon: "concierge", title: "Room Service", description: "24/7 in-room dining available" },
    { icon: "shield", title: "Security", description: "CCTV surveillance and secure premises" },
    { icon: "coffee", title: "Restaurant", description: "Multi-cuisine dining experience" },
    { icon: "wine", title: "Bar", description: "Premium beverages and cocktails" },
    { icon: "music", title: "Live Events", description: "Music nights and entertainment" },
    { icon: "users", title: "Banquet Hall", description: "Events, parties, and celebrations" },
  ],
  rooms: [
    { type: "Deluxe Room", description: "Comfortable room with modern amenities and city views", price: "From ₹3,500/night", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80" },
    { type: "Premium Room", description: "Spacious room with enhanced luxury and premium furnishings", price: "From ₹5,000/night", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80" },
    { type: "Suite", description: "Our finest accommodation with separate living area and exclusive services", price: "From ₹8,000/night", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80" },
  ],
  restaurant: {
    name: "The Restaurant at Hotel Himalayan",
    tagline: "A Culinary Journey Through Flavours",
    description:
      "Our multi-cuisine restaurant offers a culinary journey that blends local Himalayan flavours with global techniques. From North Indian favourites to continental specialities, every dish is prepared with the freshest ingredients and served in an elegant ambience that complements your dining experience.",
    features: [
      { icon: "utensils", title: "Multi-Cuisine Menu", description: "North Indian, Continental, Chinese, and Local Himalayan Specialities" },
      { icon: "leaf", title: "Fresh Ingredients", description: "Locally sourced produce and premium quality meats" },
      { icon: "chef-hat", title: "Expert Chefs", description: "Trained culinary professionals crafting each dish to perfection" },
      { icon: "clock", title: "Open Daily", description: "11:00 AM – 11:00 PM, seven days a week" },
    ],
    menuHighlights: [
      { name: "Butter Chicken", price: "₹420", category: "North Indian", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80", description: "Creamy tomato-based curry with tender chicken" },
      { name: "Dal Makhani", price: "₹320", category: "North Indian", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80", description: "Slow-cooked black lentils finished with cream" },
      { name: "Grilled Salmon", price: "₹680", category: "Continental", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80", description: "Fresh Atlantic salmon with lemon butter sauce" },
      { name: "Paneer Tikka", price: "₹350", category: "Starter", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80", description: "Marinated cottage cheese grilled in tandoor" },
      { name: "Biryani Special", price: "₹450", category: "Special", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", description: "Fragrant basmati rice with aromatic spices" },
      { name: "Mushroom Risotto", price: "₹520", category: "Continental", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80", description: "Arborio rice with wild mushrooms and parmesan" },
    ],
    chefSpecial: {
      name: "Himalayan Thali",
      description: "A curated platter featuring the best of Uttarakhand cuisine — including Aloo Ke Gutke, Kafuli, Chainsoo, Jhangora Kheer, and fresh rotis. A true taste of the mountains, prepared with traditional recipes passed down through generations.",
      price: "₹550",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80",
    },
  },
  bar: {
    name: "The Bar at Hotel Himalayan",
    tagline: "Where Every Sip Tells a Story",
    description:
      "Unwind in our sophisticated bar offering an impressive selection of premium spirits, crafted cocktails, and refreshing mocktails. Whether it is a quiet evening drink or a weekend celebration, our bar provides the perfect setting with ambient lighting, comfortable seating, and expert mixologists.",
    signatureDrinks: [
      { name: "Golden Hour", description: "Our signature cocktail with a hint of saffron and citrus", type: "Cocktail", price: "₹450", image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80" },
      { name: "Himalayan Bliss", description: "A refreshing blend of mint, lime, and mountain herbs", type: "Mocktail", price: "₹250", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80" },
      { name: "Classic Old Fashioned", description: "Bourbon, bitters, sugar, and orange peel — timeless", type: "Cocktail", price: "₹500", image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&q=80" },
      { name: "Berry Sparkle", description: "Mixed berries with soda and a splash of lime", type: "Mocktail", price: "₹220", image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=400&q=80" },
    ],
    offers: [
      { title: "Happy Hours", description: "5:00 PM – 7:00 PM (Weekdays)", highlight: "Flat 30% Off on Select Drinks" },
      { title: "Weekend DJ Nights", description: "Friday & Saturday, 8:00 PM Onwards", highlight: "Live Music + Special Cocktails" },
      { title: "Ladies' Night", description: "Every Wednesday, 6:00 PM Onwards", highlight: "Complimentary Welcome Drink" },
      { title: "Live Acoustic", description: "Every Sunday Evening, 7:00 PM", highlight: "Unwind with Soulful Melodies" },
    ],
  },
};

/* ---------- SIGNATURE DISHES ---------- */
export const signatureDishesData = [
  { name: "Butter Chicken", description: "Our crown jewel — creamy, rich, and perfectly spiced tomato-based curry with tender marinated chicken, finished with a touch of cream and dried fenugreek leaves.", category: "North Indian", price: "₹420", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80", isChefSpecial: true },
  { name: "Himalayan Thali", description: "A curated platter featuring the best of Uttarakhand cuisine — Aloo Ke Gutke, Kafuli, Chainsoo, and Jhangora Kheer.", category: "Special", price: "₹550", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80", isChefSpecial: true },
  { name: "Grilled Salmon", description: "Fresh Atlantic salmon fillet grilled to perfection, served with lemon butter sauce and seasonal vegetables.", category: "Continental", price: "₹680", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80", isChefSpecial: false },
  { name: "Paneer Tikka", description: "Chunks of cottage cheese marinated in spiced yoghurt, grilled in our traditional tandoor with bell peppers and onions.", category: "Starter", price: "₹350", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80", isChefSpecial: false },
  { name: "Biryani Special", description: "Fragrant long-grain basmati rice layered with slow-cooked aromatic spices and tender meat, sealed and cooked to perfection.", category: "Special", price: "₹450", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80", isChefSpecial: true },
  { name: "Mushroom Risotto", description: "Creamy Arborio rice slow-cooked with a medley of wild mushrooms, finished with aged parmesan and truffle oil.", category: "Continental", price: "₹520", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80", isChefSpecial: false },
];

/* ---------- FOUNDERS ---------- */
export const foundersData = [
  {
    name: "Ayush Panwar",
    role: "Managing Director",
    description: "A visionary leader with a passion for hospitality, Ayush founded BA Hospitality with the dream of creating exceptional guest experiences. His hands-on approach and commitment to excellence drive the brand's growth and innovation.",
    vision: "To build BA Hospitality into a nationally recognized brand that sets new standards in guest experience and hospitality innovation.",
    image: null,
  },
  {
    name: "Bikesh Sir",
    role: "Managing Director",
    description: "With deep expertise in operations and management, Bikesh brings strategic direction and operational excellence to BA Hospitality. His leadership ensures every property delivers consistent, high-quality service.",
    vision: "To create a scalable hospitality model where operational excellence and guest satisfaction go hand in hand across all our properties.",
    image: null,
  },
  {
    name: "Riya Rawat",
    role: "Marketing & Brand Coordinator",
    description: "Riya crafts the visual and narrative identity of BA Hospitality. From brand strategy to digital presence, her creative vision ensures the brand connects authentically with every guest.",
    vision: "To make BA Hospitality a digitally first brand where every touchpoint — from social media to the website — reflects our premium identity.",
    image: null,
  },
];

/* ---------- REVIEWS ---------- */
export const reviewsData = [
  { name: "Rahul Sharma", rating: 5, text: "An absolutely wonderful experience! The food was exceptional, the ambience was perfect, and the staff made us feel like royalty. Will definitely be coming back.", source: "Google Review" },
  { name: "Priya Mehta", rating: 5, text: "Hotel Himalayan exceeded all our expectations. The rooms were spotless, the restaurant served some of the best food we've had, and the location near the airport is incredibly convenient.", source: "Google Review" },
  { name: "Vikram Singh", rating: 5, text: "We celebrated our anniversary here and it was magical. The team went above and beyond to make it special. The live music on Saturday night was a lovely touch!", source: "Guest Feedback" },
  { name: "Ananya Joshi", rating: 4, text: "Great place for both business and leisure. The conference facilities are well-equipped and the restaurant serves an impressive variety of dishes. Highly recommended.", source: "Google Review" },
];

/* ---------- GALLERY ---------- */
export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "hotel", label: "Hotel" },
  { id: "restaurant", label: "Restaurant" },
  { id: "food", label: "Food" },
  { id: "ambience", label: "Ambience" },
  { id: "events", label: "Events" },
];

/* ---------- SPECIAL OFFERS ---------- */
export const specialOffersData = [
  { title: "Weekend Brunch Special", description: "Enjoy a lavish brunch buffet every Saturday and Sunday from 11:00 AM to 3:00 PM with unlimited food and select beverages.", discount: "25% Off", validTill: "August 31, 2026", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80", code: "BRUNCH25" },
  { title: "Corporate Lunch Package", description: "Special pricing for corporate groups of 10 or more. Includes a set menu with starter, main course, and dessert.", discount: "20% Off", validTill: "Ongoing", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", code: "CORP20" },
  { title: "Birthday Celebration Package", description: "Make your birthday unforgettable with a complimentary cake, decorated table, and a special surprise from our team.", discount: "Free Cake", validTill: "Ongoing", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80", code: "BDAY2026" },
  { title: "Stay & Dine Combo", description: "Book any room and get 15% off on your restaurant bill during the stay. Includes complimentary breakfast.", discount: "15% Off", validTill: "September 30, 2026", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80", code: "STAY15" },
];

/* ---------- INSTAGRAM ---------- */
export const instagramPosts = [
  { id: 1, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80", alt: "Fine dining at Hotel Himalayan", likes: 234 },
  { id: 2, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80", alt: "Hotel Himalayan exterior", likes: 189 },
  { id: 3, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80", alt: "Signature dish presentation", likes: 312 },
  { id: 4, image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80", alt: "Live music night", likes: 276 },
  { id: 5, image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80", alt: "Cocktail at the bar", likes: 198 },
  { id: 6, image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&q=80", alt: "Evening ambience", likes: 245 },
];