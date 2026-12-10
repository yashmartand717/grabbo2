// Grabbo Web - Site Content
// Edit this file to update products, events and testimonials. No other file needs to change.
//
// Product photos go in public/products/ and are referenced as "/products/<file name>".
// Product categories must match a catalog tab: precautions, beverages, bakery, coffee, snacks.
// A product's "suggestion" (optional) shows as a badge on its photo.

export const CATEGORY_LABELS = {
  precautions: 'Precautions & Health',
  beverages: 'Beverages & Shakes',
  bakery: 'Bakery & Sweets',
  coffee: 'Coffee & Pantry',
  snacks: 'Snacks & Chips'
};

const IMAGE_DIMENSIONS = {
  '/products/n95_mask.webp': [500, 500],
  '/products/sanitizer.webp': [499, 600],
  '/products/repellent.webp': [600, 530],
  '/products/antiseptic.webp': [450, 600],
  '/products/crocin.webp': [302, 480],
  '/products/vicks.webp': [480, 600],
  '/products/electral.webp': [480, 388],
  '/products/thermometer.webp': [480, 518],
  '/products/thumbs/antiseptic.webp': [180, 240],
  '/products/thumbs/crocin.webp': [151, 240],
  '/products/thumbs/electral.webp': [240, 194],
  '/products/thumbs/repellent.webp': [240, 212],
  '/products/thumbs/sanitizer.webp': [200, 240],
  '/products/thumbs/thermometer.webp': [222, 240],
  '/products/thumbs/vicks.webp': [192, 240],
  '/events/jalsa_event_collage.jpg': [1024, 576]
};

/** Returns intrinsic [width, height] for product, thumb, or event images to prevent CLS. */
export const getImageDimensions = (src) => {
  if (IMAGE_DIMENSIONS[src]) return IMAGE_DIMENSIONS[src];
  if (String(src).startsWith('/products/thumbs/')) return [240, 240];
  if (String(src).startsWith('/products/')) return [600, 600];
  return null;
};

export const products = [
  // --- Precautions & Health ---
  { category: "precautions", name: "N95 Face Mask", desc: "High filtration efficiency mask for protection against viruses & dust.", image: "/products/n95_mask.webp", price: "₹25", suggestion: "Protects against Covid & Viruses" },
  { category: "precautions", name: "Dettol Hand Sanitizer", desc: "Kills 99.9% of germs without water. Essential pocket protection.", image: "/products/sanitizer.webp", price: "₹50", suggestion: "Prevents Viral Infections" },
  { category: "precautions", name: "Lifebuoy Total 10 Soap", desc: "Advanced germ protection soap with silver shield formula.", image: "/products/soap.webp", price: "₹38", suggestion: "Washes away germs" },
  { category: "precautions", name: "Odomos Mosquito Repellent", desc: "Clinically tested cream for Dengue and Malaria protection.", image: "/products/repellent.webp", price: "₹65", suggestion: "Helps in Dengue & Malaria" },
  { category: "precautions", name: "Savlon Antiseptic Liquid", desc: "First aid disinfectant liquid for wounds, cuts & personal hygiene.", image: "/products/antiseptic.webp", price: "₹45", suggestion: "First aid & hygiene" },
  { category: "precautions", name: "Crocin Advance Tablet", desc: "Fast-acting relief for fever, headache, and body aches.", image: "/products/crocin.webp", price: "₹20", suggestion: "Relieves Fever & Pain" },
  { category: "precautions", name: "Vicks VapoRub", desc: "Effective multi-symptom relief from cold, cough, and blocked nose.", image: "/products/vicks.webp", price: "₹55", suggestion: "Relieves Cold & Cough" },
  { category: "precautions", name: "Electral ORS Powder", desc: "WHO-based oral rehydration salts formula for dehydration & fatigue.", image: "/products/electral.webp", price: "₹22", suggestion: "Prevents Dehydration" },
  { category: "precautions", name: "Digital Thermometer", desc: "Quick 10-second accurate digital body temperature measurement.", image: "/products/thermometer.webp", price: "₹180", suggestion: "Checks Fever Accurately" },

  // --- Beverages & Shakes ---
  { category: "beverages", name: "Alo Frut Blood Orange Mojito", desc: "Refreshing mocktail with tangy blood orange and real aloe vera.", image: "/products/alo_frut_orange.webp", price: "₹40" },
  { category: "beverages", name: "Alo Frut Kiwi Mojito", desc: "Crisp sweet and sour kiwi refreshment packed with aloe pulp.", image: "/products/alo_frut_kiwi.webp", price: "₹40" },
  { category: "beverages", name: "Amul Badam Shaker", desc: "Rich and creamy almond flavored milk with real badam bits.", image: "/products/amul_badam.webp", price: "₹35" },
  { category: "beverages", name: "Amul Kool Kesar", desc: "Classic saffron-infused chilled milk for an instant energy boost.", image: "/products/amul_kool_kesar.webp", price: "₹30" },
  { category: "beverages", name: "Coolberg Cranberry", desc: "Non-alcoholic craft cranberry malt beer with rich fruity notes.", image: "/products/coolberg.webp", price: "₹85" },
  { category: "beverages", name: "Coolberg Peach", desc: "Crisp and aromatic non-alcoholic peach flavored malt beverage.", image: "/products/coolberg.webp", price: "₹85" },
  { category: "beverages", name: "Schweppes Tonic Water", desc: "Crisp, bubbly Indian tonic water with delicate citrus quinine notes.", image: "/products/schweppes_tonic.webp", price: "₹60" },
  { category: "beverages", name: "Schweppes Ginger Ale", desc: "Bubbly golden ginger ale with a sharp and refreshing kick.", image: "/products/schweppes_ginger_ale.webp", price: "₹60" },
  { category: "beverages", name: "Epigamia Milkshake Vanilla", desc: "High protein, creamy milkshake enriched with real vanilla & calcium.", image: "/products/epigamia_vanilla.webp", price: "₹40" },
  { category: "beverages", name: "Raw Pressery Aam Panna", desc: "Traditional Indian raw mango cooler packed with electrolytes.", image: "/products/raw_pressery_aam_panna.webp", price: "₹70" },
  { category: "beverages", name: "Hell Energy Watermelon", desc: "High-octane watermelon energy drink with B-vitamins & taurine.", image: "/products/hell_energy.webp", price: "₹60" },
  { category: "beverages", name: "Amul Sweet Lassi", desc: "Thick, traditional probiotic sweet yogurt drink served chilled.", image: "/products/amul_lassi.webp", price: "₹25" },
  { category: "beverages", name: "Amul Masti Buttermilk", desc: "Refreshing spiced cooling chaas with curry leaves & ginger.", image: "/products/amul_buttermilk.webp", price: "₹15" },
  { category: "beverages", name: "Sofit Soya Milk Chocolate", desc: "Plant-based dairy-free chocolate milk rich in protein & omega-3.", image: "/products/sofit_choco.webp", price: "₹38" },
  { category: "beverages", name: "Hershey's Cookies & Cream", desc: "Thick and indulgent cookies & cream chocolate milkshake.", image: "/products/hersheys_cookies_cream.webp", price: "₹45" },

  // --- Coffee & Pantry ---
  { category: "coffee", name: "Davidoff Fine Aroma Coffee", desc: "100% Arabica luxury instant coffee with delicate acidic notes.", image: "/products/davidoff_coffee.webp", price: "₹550" },
  { category: "coffee", name: "Grabbo Special Hot Coffee", desc: "Freshly brewed rich espresso roast coffee made to order.", image: "/products/grabbo_hot_coffee.webp", price: "₹30" },
  { category: "coffee", name: "Maggi Masala Special Noodles", desc: "Classic late-night 2 AM companion cooked piping hot with veggies.", image: "/products/maggi_noodles.webp", price: "₹40" },

  // --- Bakery & Sweets ---
  { category: "bakery", name: "Winkies Mango Swiss Roll", desc: "Soft, fluffy sponge roll wrapped around luscious mango cream.", image: "/products/winkies_swiss_roll.webp", price: "₹25" },
  { category: "bakery", name: "Winkies Rich Butter Fruit Cake", desc: "Golden butter sponge loaded with candied fruit bits and raisins.", image: "/products/winkies_fruit_cake.webp", price: "₹30" },
  { category: "bakery", name: "Winkies Sliced Choco Cake", desc: "Decadent dark chocolate slice cake with cocoa drizzle.", image: "/products/winkies_choco_cake.webp", price: "₹25" },

  // --- Snacks & Chips ---
  { category: "snacks", name: "Bingo! Cheese Nachos", desc: "Crunchy golden corn tortilla chips layered with cheesy tang.", image: "/products/bingo_nachos.webp", price: "₹30" },
  { category: "snacks", name: "Bingo! Mad Angles Achaari", desc: "Perfect triangular crunchy chips coated in zesty achaari masala.", image: "/products/bingo_mad_angles.webp", price: "₹20" },
  { category: "snacks", name: "Fun Flips Baked Puffs", desc: "Classic nostalgic khatta-meetha crunchy baked corn puffs.", image: "/products/fun_flips_puffs.webp", price: "₹15" }
];

export const cafeFomoMenu = [
  {
    category: "momos",
    tabLabel: "🥟 Momos",
    badge: "Steamed & Crispy",
    title: "🥟 Momo Delights",
    portionHint: "5 pcs / 10 pcs",
    items: [
      {
        name: "Steamed Momo – Veg",
        desc: "Plump steamed vegetable dumplings served hot with spicy red momo chutney (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/steamed-veg-momo.webp",
        price: "₹60 / ₹120"
      },
      {
        name: "Steamed Momo – Paneer",
        desc: "Soft steamed dumplings packed with seasoned cottage cheese filling and red chutney (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/steamed-paneer-momo.webp",
        price: "₹80 / ₹150"
      },
      {
        name: "Steamed Momo – Cheese Corn",
        desc: "Delicate steamed momos stuffed with molten cheese and sweet golden corn (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/steamed-cheese-corn-momo.webp",
        price: "₹100 / ₹180"
      },
      {
        name: "Crackling Momo – Cheese Corn",
        desc: "Extra-crispy golden fried momos oozing with melted cheese and sweet corn (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/crackling-cheese-corn-momo.webp",
        price: "₹80 / ₹150"
      },
      {
        name: "Crackling Momo – Paneer",
        desc: "Crunchy golden-fried paneer dumplings served piping hot with fiery momo dip (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/crackling-paneer-momo.webp",
        price: "₹120 / ₹200"
      },
      {
        name: "Crackling Momo – Veg",
        desc: "Crispy fried vegetable momos with a satisfying crunch and spicy chutney (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/crackling-veg-momo.webp",
        price: "₹100 / ₹180"
      },
      {
        name: "Creamy Sauce Veg Momo",
        tag: "Special",
        desc: "Steamed veg momos tossed in rich velvety café cream sauce with herbs & chili flakes (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/creamy-sauce-veg-momo.webp",
        price: "₹100 / ₹160",
        highlight: true
      },
      {
        name: "Creamy Sauce Momo – Paneer",
        desc: "Succulent paneer momos coated in spiced creamy café gravy and fresh herbs (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/creamy-sauce-paneer-momo.webp",
        price: "₹120 / ₹200",
        highlight: true
      },
      {
        name: "Creamy Sauce Momo – Cheese Corn",
        desc: "Cheese-corn dumplings drenched in luscious creamy sauce with sweet corn kernels (5 pcs / 10 pcs).",
        image: "/images/cafe-fomo/products/creamy-sauce-cheese-corn-momo.webp",
        price: "₹150 / ₹220",
        highlight: true
      }
    ]
  },
  {
    category: "sandwiches",
    tabLabel: "🥪 Sandwiches",
    badge: "Grilled & Toasted",
    title: "🥪 Sandwiches",
    items: [
      {
        name: "Veg Grilled Sandwich",
        desc: "Crispy golden toasted sandwich layered with fresh garden veggies and mint chutney.",
        image: "/images/cafe-fomo/products/veg-grilled-sandwich.webp",
        price: "₹100"
      },
      {
        name: "Cheese Corn Sandwich",
        desc: "Toasted grilled sandwich loaded with melted mozzarella cheese and sweet corn.",
        image: "/images/cafe-fomo/products/cheese-corn-sandwich.webp",
        price: "₹120"
      },
      {
        name: "Paneer Tikka Sandwich",
        tag: "Must Try",
        desc: "Char-grilled spiced paneer tikka stuffed inside crisp butter-toasted bread with smoky mayo.",
        image: "/images/cafe-fomo/products/paneer-tikka-sandwich.webp",
        price: "₹150",
        highlight: true
      }
    ]
  },
  {
    category: "burgers",
    tabLabel: "🍔 Burgers",
    badge: "Big Buns",
    title: "🍔 Burgers",
    items: [
      {
        name: "Aloo Tikki Burger",
        desc: "Crispy spiced Indian potato patty with fresh lettuce, tomato, onions, and tangy burger sauce.",
        image: "/images/cafe-fomo/products/aloo-tikki-burger.webp",
        price: "₹60"
      },
      {
        name: "Iceland Burger",
        desc: "Crispy veggie patty topped with cool creamy herb-mayo, cucumber, and fresh lettuce.",
        image: "/images/cafe-fomo/products/iceland-burger.webp",
        price: "₹70"
      },
      {
        name: "Veg Spicy Burger",
        desc: "Fiery spiced crispy veg patty stacked with jalapenos, red chili sauce, and crunchy slaw.",
        image: "/images/cafe-fomo/products/veg-spicy-burger.webp",
        price: "₹70"
      },
      {
        name: "Double Tikki Burger",
        desc: "Tall double-layered crispy aloo tikki burger stacked with cheese, crisp greens, and sauces.",
        image: "/images/cafe-fomo/products/double-tikki-burger.webp",
        price: "₹90"
      },
      {
        name: "Crispy Paneer Burger",
        tag: "Popular",
        desc: "Thick golden crunch-fried paneer fillet burger with iceberg lettuce and zesty chipotle mayo.",
        image: "/images/cafe-fomo/products/crispy-paneer-burger.webp",
        price: "₹90",
        highlight: true
      },
      {
        name: "Cheese Burger",
        desc: "Juicy café veggie burger loaded with double melted cheddar cheese on a toasted sesame bun.",
        image: "/images/cafe-fomo/products/cheese-burger.webp",
        price: "₹100"
      }
    ]
  },
  {
    category: "soups",
    tabLabel: "🥣 Soups",
    badge: "Warm & Hearty",
    title: "🥣 Soups",
    items: [
      {
        name: "Manchow Soup",
        desc: "Steaming soy-garlic Indo-Chinese vegetable soup topped with crunchy golden fried noodles.",
        image: "/images/cafe-fomo/products/manchow-soup.webp",
        price: "₹50"
      },
      {
        name: "Tomato Soup",
        desc: "Rich velvety roasted tomato soup finished with fresh cream swirl and crispy croutons.",
        image: "/images/cafe-fomo/products/tomato-soup.webp",
        price: "₹50"
      },
      {
        name: "Mix Veg Soup",
        desc: "Wholesome clear aromatic vegetable broth brimming with diced carrots, beans, corn, and pepper.",
        image: "/images/cafe-fomo/products/mix-veg-soup.webp",
        price: "₹70"
      },
      {
        name: "Sweet Corn Soup",
        desc: "Warm comforting golden sweet corn vegetable soup garnished with spring onions.",
        image: "/images/cafe-fomo/products/sweet-corn-soup.webp",
        price: "₹70"
      }
    ]
  },
  {
    category: "beverages",
    tabLabel: "☕ Chai & Coffee",
    badge: "Dostea & Brews",
    title: "☕ Hot Beverages",
    items: [
      {
        name: "Chai",
        desc: "Freshly brewed steaming Indian masala chai with rich milky aroma.",
        image: "/images/cafe-fomo/products/chai.webp",
        price: "₹25"
      },
      {
        name: "Kulhad Chai",
        tag: "Campus Fav",
        desc: "Authentic spiced cardamom & ginger chai poured steaming hot into an earthen clay kulhad.",
        image: "/images/cafe-fomo/products/kulhad-chai.webp",
        price: "₹30",
        highlight: true
      },
      {
        name: "Green Tea",
        desc: "Light, soothing hot brewed green tea for a refreshing campus study break.",
        image: "/images/cafe-fomo/products/green-tea.webp",
        price: "₹25"
      },
      {
        name: "Lemon Tea",
        desc: "Warm tangy citrus-infused hot tea balanced with zesty fresh lemon.",
        image: "/images/cafe-fomo/products/lemon-tea.webp",
        price: "₹25"
      },
      {
        name: "Kadha (Winter Special)",
        desc: "Traditional soothing herbal kadha brewed with ginger, tulsi, cinnamon, and cloves.",
        image: "/images/cafe-fomo/products/kadha.webp",
        price: "₹25"
      },
      {
        name: "Hot Coffee",
        desc: "Freshly brewed frothy café-style hot coffee with velvety milk microfoam.",
        image: "/images/cafe-fomo/products/hot-coffee.webp",
        price: "₹40"
      }
    ]
  },
  {
    category: "maggi-fries",
    tabLabel: "🍟 Maggi & Fries",
    badge: "Chai Paas Hai",
    title: "🍟 Snacks with Tea & Maggi",
    items: [
      {
        name: "Bun Maska",
        desc: "Soft golden toasted Irani-style sweet bun slathered generously with melting butter.",
        image: "/images/cafe-fomo/products/bun-maska.webp",
        price: "₹40"
      },
      {
        name: "Plain Maggi",
        desc: "Steaming hot classic masala Maggi noodles cooked to perfection for any hour.",
        image: "/images/cafe-fomo/products/plain-maggi.webp",
        price: "₹40"
      },
      {
        name: "Veg Maggi",
        desc: "Hot masala Maggi noodles tossed with colorful peas, carrots, capsicum, and sweet corn.",
        image: "/images/cafe-fomo/products/veg-maggi.webp",
        price: "₹60"
      },
      {
        name: "Veg Spicy Maggi",
        desc: "Fiery tadka vegetable Maggi loaded with chili flakes, green chilies, and fresh coriander.",
        image: "/images/cafe-fomo/products/veg-spicy-maggi.webp",
        price: "₹70"
      },
      {
        name: "Cheese Maggi",
        tag: "Popular",
        desc: "Piping hot masala Maggi topped with a generous blanket of gooey melted cheese.",
        image: "/images/cafe-fomo/products/cheese-maggi.webp",
        price: "₹80",
        highlight: true
      },
      {
        name: "Garlic Bread",
        desc: "Golden toasted herb-garlic baguette slices topped with bubbling mozzarella and parsley.",
        image: "/images/cafe-fomo/products/garlic-bread.webp",
        price: "₹100"
      },
      {
        name: "French Fries",
        desc: "Crisp golden salted classic French fries served hot with tangy tomato ketchup.",
        image: "/images/cafe-fomo/products/french-fries.webp",
        price: "₹90"
      },
      {
        name: "Peri Peri Fries",
        desc: "Crispy golden fries dusted generously with spicy red-orange peri peri seasoning.",
        image: "/images/cafe-fomo/products/peri-peri-fries.webp",
        price: "₹100"
      },
      {
        name: "Cheese Loaded Fries",
        tag: "Must Try",
        desc: "Crispy fries smothered in rich molten cheddar cheese sauce, jalapenos, and herbs.",
        image: "/images/cafe-fomo/products/cheese-loaded-fries.webp",
        price: "₹120",
        highlight: true
      }
    ]
  },
  {
    category: "mocktails",
    tabLabel: "🍹 Mocktails",
    badge: "Chilled & Fizzy",
    title: "🍹 Mocktails",
    items: [
      {
        name: "Virgin Mojito",
        desc: "Sparkling chilled mojito muddled with fresh mint leaves, tangy lime, and crushed ice.",
        image: "/images/cafe-fomo/products/virgin-mojito.webp",
        price: "₹90"
      },
      {
        name: "Green Apple Mojito",
        desc: "Crisp emerald green apple cooler muddled with mint and fizzy soda over ice.",
        image: "/images/cafe-fomo/products/green-apple-mojito.webp",
        price: "₹90"
      },
      {
        name: "Blue Lagoon",
        tag: "Signature",
        desc: "Electric turquoise citrus-curacao mocktail served chilled with lemon wheel and mint.",
        image: "/images/cafe-fomo/products/blue-lagoon.webp",
        price: "₹90",
        highlight: true
      },
      {
        name: "Pink Lady",
        desc: "Refreshing rosy-pink sparkling berry citrus mocktail served ice cold.",
        image: "/images/cafe-fomo/products/pink-lady.webp",
        price: "₹90"
      },
      {
        name: "Pinacolada",
        desc: "Creamy tropical coconut and pineapple cooler garnished with a fresh pineapple wedge.",
        image: "/images/cafe-fomo/products/pinacolada.webp",
        price: "₹100"
      },
      {
        name: "Kaala Khatta",
        desc: "Tangy nostalgic jamun-spice cooler over crushed ice with a zesty masala kick.",
        image: "/images/cafe-fomo/products/kaala-khatta.webp",
        price: "₹90"
      }
    ]
  },
  {
    category: "shakes",
    tabLabel: "🥤 Shakes",
    badge: "Thick & Creamy",
    title: "🥤 Shakes & Coolers",
    items: [
      {
        name: "Vanilla Shake",
        desc: "Thick creamy classic vanilla milkshake topped with whipped cream.",
        image: "/images/cafe-fomo/products/vanilla-shake.webp",
        price: "₹100"
      },
      {
        name: "Chocolate Shake",
        desc: "Rich decadent dark chocolate shake blended thick with cocoa swirls and whipped cream.",
        image: "/images/cafe-fomo/products/chocolate-shake.webp",
        price: "₹100"
      },
      {
        name: "Strawberry Shake",
        desc: "Velvety pastel pink strawberry milkshake topped with smooth whipped cream.",
        image: "/images/cafe-fomo/products/strawberry-shake.webp",
        price: "₹100"
      },
      {
        name: "Black Currant Shake",
        desc: "Sweet and tangy royal purple black currant shake blended creamy and chilled.",
        image: "/images/cafe-fomo/products/black-currant-shake.webp",
        price: "₹100"
      },
      {
        name: "Cold Coffee",
        tag: "Bestseller",
        desc: "Café FOMO's signature chilled blended espresso cold coffee topped with cocoa foam.",
        image: "/images/cafe-fomo/products/cold-coffee.webp",
        price: "₹100",
        highlight: true
      },
      {
        name: "Oreo Shake",
        desc: "Thick cookies-and-cream Oreo milkshake topped with whipped cream and cookie crunch.",
        image: "/images/cafe-fomo/products/oreo-shake.webp",
        price: "₹120",
        highlight: true
      },
      {
        name: "Iced Tea",
        desc: "Crisp chilled peach-lemon brewed iced tea served tall over ice cubes and mint.",
        image: "/images/cafe-fomo/products/iced-tea.webp",
        price: "₹100"
      }
    ]
  }
];

// Upcoming events are shown on both the About page and the Events page, in this order.
// "endDate" (YYYY-MM-DD) is the event's last day: from the next day it moves to "Past Events"
// on the Events page automatically. Delete an event to remove it from the site entirely.
// With no upcoming events, both pages show a "follow us" note instead.
// "featured: true" gives an event the large card layout.
export const events = [
  {
    featured: true,
    endDate: "2026-10-26",
    title: "JALSA 2.0",
    image: "/events/jalsa_event_collage.jpg",
    imageAlt: "JALSA 2.0 Event by Grabbo at Shiv Nadar University",
    imageBadge: "✨ Featured Campus Event",
    status: "🎉 Grand Campus Celebration",
    tag: "Breeze × Grabbo",
    desc: "An unforgettable festive night hosted by Grabbo in collaboration with Breeze at Shiv Nadar University! A high-energy evening of music, Garba & Dandiya dance, and delectable snacks curated directly by Grabbo.",
    date: "October 26th • 6:00 PM – 10:00 PM",
    location: "Library Lawn, Shiv Nadar University",
    host: "Grabbo @ Shopping Arcade × Breeze",
    perk: "🪔 Music, Dandiya, Delectable Grabbo Snacks & Refreshments"
  }
];

// "Weather at SNU" section: food picks for the current weather on campus.
// Product names must match a product's "name" above exactly; unknown names are skipped.
// Which mood applies: rainy if it is raining, otherwise by temperature —
// hot 32°C and above, warm 26–32°C, pleasant 18–26°C, cold below 18°C.
export const weatherSuggestions = {
  hot: {
    icon: "☀️",
    title: "Beat the Heat",
    subtitle: "It's scorching at SNU. Cool down with chilled coolers and stay hydrated.",
    products: ["Raw Pressery Aam Panna", "Amul Masti Buttermilk", "Amul Sweet Lassi", "Alo Frut Blood Orange Mojito", "Schweppes Tonic Water", "Electral ORS Powder"]
  },
  warm: {
    icon: "🌤️",
    title: "Warm Day Refreshers",
    subtitle: "A warm one on campus. Grab something cold and fizzy between classes.",
    products: ["Coolberg Cranberry", "Epigamia Milkshake Vanilla", "Hershey's Cookies & Cream", "Amul Kool Kesar", "Alo Frut Kiwi Mojito", "Hell Energy Watermelon"]
  },
  rainy: {
    icon: "🌧️",
    title: "Rainy Day Cravings",
    subtitle: "It's raining at SNU. Nothing beats hot Maggi, coffee and crunchy snacks.",
    products: ["Maggi Masala Special Noodles", "Grabbo Special Hot Coffee", "Bingo! Cheese Nachos", "Bingo! Mad Angles Achaari", "Fun Flips Baked Puffs", "Winkies Rich Butter Fruit Cake"]
  },
  pleasant: {
    icon: "🍃",
    title: "Perfect Weather Picks",
    subtitle: "Lovely weather on campus. Ideal for coffee and a sweet bite with friends.",
    products: ["Grabbo Special Hot Coffee", "Winkies Mango Swiss Roll", "Winkies Rich Butter Fruit Cake", "Amul Badam Shaker", "Epigamia Milkshake Vanilla", "Bingo! Cheese Nachos"]
  },
  cold: {
    icon: "🧣",
    title: "Warm Up, SNU",
    subtitle: "Chilly out there. Warm yourself up with something hot and comforting.",
    products: ["Grabbo Special Hot Coffee", "Davidoff Fine Aroma Coffee", "Maggi Masala Special Noodles", "Winkies Sliced Choco Cake", "Winkies Rich Butter Fruit Cake", "Sofit Soya Milk Chocolate"]
  }
};

// Health news only shows headlines from these outlets (website domains, without "www.").
// Add or remove a domain to change which outlets are trusted.
export const newsSources = [
  "indiatoday.in",
  "hindustantimes.com",
  "timesofindia.indiatimes.com",
  "economictimes.indiatimes.com",
  "economictimes.com",
  "ndtv.com",
  "indianexpress.com",
  "newindianexpress.com",
  "thehindu.com",
  "theprint.in",
  "livemint.com",
  "business-standard.com",
  "news18.com",
  "moneycontrol.com",
  "timesnownews.com",
  "deccanherald.com",
  "tribuneindia.com",
  "pib.gov.in",
  "mohfw.gov.in",
  "who.int"
];

// Shown in the "What The Campus Says" scrolling section.
export const testimonials = [
  {
    badge: "Late Night Savior",
    text: "Grabbo is literally the reason I survived mid-sem exams. Having hot Maggi, chilled Red Bull, and stationery available at 2 AM inside the arcade is a blessing for hostelers!",
    author: "Aarav Sharma",
    role: "3rd Year B.Tech CSE • SNU Hostel 3",
    avatar: "AS"
  },
  {
    badge: "Local Vocal Fan",
    text: "The 'Local Vocal' sessions at Grabbo are unmatched! Performing acoustic sets on open mic nights while enjoying cold hazelnut brew has created my best campus memories.",
    author: "Sneha Mukherjee",
    role: "2nd Year B.Des • Campus Culture Club",
    avatar: "SM"
  },
  {
    badge: "Daily Convenience",
    text: "As faculty living on campus, having a full-fledged departmental store with fresh bakery, pantry staples, and prompt doorstep delivery makes university life so seamless.",
    author: "Prof. Rajesh Verma",
    role: "Faculty Resident • Shiv Nadar University",
    avatar: "RV"
  },
  {
    badge: "Breeze & Events",
    text: "JALSA 2.0 collaboration between Breeze and Grabbo was the absolute highlight of the semester! Great music, festive Dandiya energy, and delicious street snacks.",
    author: "Ananya Gupta",
    role: "4th Year BMS • Student Council",
    avatar: "AG"
  },
  {
    badge: "Distant Parent Care",
    text: "Sending care essentials to our son from Bengaluru used to worry us until we found Grabbo’s parent support desk. They ensure timely deliveries and warm care for our ward!",
    author: "Meenakshi & Suresh Iyer",
    role: "Parents from Bengaluru • Grabbo Connect",
    avatar: "MI"
  },
  {
    badge: "Energy & Refreshments",
    text: "For all our sports tournaments and late practice matches, Grabbo supplied energy drinks, electrolytes, and wholesome snacks without any delay. Highly dependable!",
    author: "Rohan Mehta",
    role: "Club President • SNU Sports Society",
    avatar: "RM"
  }
];
