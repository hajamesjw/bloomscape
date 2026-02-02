// ============================================
// BLOOMSCAPE PRODUCT DATA
// ============================================

const products = [
  // Indoor Plants / Best Sellers
  {
    id: 1,
    title: 'Monstera Deliciosa',
    handle: 'monstera-deliciosa',
    price: 65.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80',
      'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=600&q=80',
      'https://images.unsplash.com/photo-1632321097315-39bb03d28be5?w=600&q=80'
    ],
    badge: 'Best Seller',
    categories: ['indoor-plants', 'easy-care'],
    description: 'The iconic Swiss Cheese Plant with its dramatic split leaves. A statement piece that brings instant tropical vibes to any room. Native to Central American rainforests, this climbing vine can grow to impressive heights with proper support.',
    care: {
      light: 'Bright indirect light',
      water: 'Weekly, when top inch is dry',
      difficulty: 'Easy'
    },
    size: 'Medium (2-3 ft)',
    potSize: '6" pot',
    stock: 12,
    soldThisWeek: 47,
    frequentlyBoughtWith: [4, 10],
    reviews: {
      average: 4.9,
      count: 127,
      items: [
        { author: 'Sarah M.', rating: 5, date: '2026-01-15', title: 'Absolutely stunning!', body: 'This Monstera arrived in perfect condition. The leaves are huge and so healthy. Already seeing new growth after just 2 weeks!', verified: true },
        { author: 'James K.', rating: 5, date: '2026-01-10', title: 'Instagram worthy', body: 'Exactly what I was looking for. Makes my living room look like a jungle paradise.', verified: true },
        { author: 'Emily R.', rating: 4, date: '2026-01-05', title: 'Beautiful but needs attention', body: 'Gorgeous plant! Just note it does need consistent watering and bright light to thrive.', verified: true }
      ]
    }
  },
  {
    id: 2,
    title: 'Snake Plant',
    handle: 'snake-plant',
    price: 45.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1597055181300-e3633a917e5b?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1597055181300-e3633a917e5b?w=600&q=80',
      'https://images.unsplash.com/photo-1593691509543-c55fb32e9de4?w=600&q=80'
    ],
    badge: null,
    categories: ['indoor-plants', 'low-light', 'easy-care', 'pet-friendly'],
    description: 'The ultimate beginner-friendly plant. Snake plants are nearly indestructible and thrive on neglect. They\'re also excellent air purifiers, removing toxins while you sleep.',
    care: {
      light: 'Low to bright indirect',
      water: 'Every 2-3 weeks',
      difficulty: 'Very Easy'
    },
    size: 'Medium (2-3 ft)',
    potSize: '6" pot',
    stock: 25,
    soldThisWeek: 38,
    frequentlyBoughtWith: [6, 4],
    reviews: {
      average: 4.8,
      count: 89,
      items: [
        { author: 'Mike D.', rating: 5, date: '2026-01-18', title: 'Perfect for beginners', body: 'I have killed every plant I\'ve ever owned, but this one is thriving! Perfect for my office with no windows.', verified: true },
        { author: 'Lisa T.', rating: 5, date: '2026-01-12', title: 'Air purifying wonder', body: 'Love having this in my bedroom. Sleep better knowing it\'s cleaning the air!', verified: true },
        { author: 'David W.', rating: 4, date: '2026-01-08', title: 'Great plant, slow grower', body: 'Healthy and beautiful. Just don\'t expect rapid growth - these take their time.', verified: true }
      ]
    }
  },
  {
    id: 3,
    title: 'Fiddle Leaf Fig',
    handle: 'fiddle-leaf-fig',
    price: 89.00,
    comparePrice: 110.00,
    image: 'https://images.unsplash.com/photo-1620127682229-33388276e540?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1620127682229-33388276e540?w=600&q=80',
      'https://images.unsplash.com/photo-1594582387469-e1b34e2a3c93?w=600&q=80'
    ],
    badge: 'Sale',
    categories: ['indoor-plants', 'large-plants'],
    description: 'The Instagram-famous fiddle leaf fig with its large, violin-shaped leaves. A true showstopper that adds architectural interest to any space. Requires consistent care but rewards you with stunning growth.',
    care: {
      light: 'Bright indirect light',
      water: 'Weekly, consistent schedule',
      difficulty: 'Moderate'
    },
    size: 'Large (4-5 ft)',
    potSize: '10" pot',
    stock: 5,
    saleEnds: '2026-02-10T23:59:59',
    soldThisWeek: 23,
    frequentlyBoughtWith: [5, 12],
    reviews: {
      average: 4.6,
      count: 64,
      items: [
        { author: 'Amanda P.', rating: 5, date: '2026-01-20', title: 'Worth the effort!', body: 'Yes, it needs attention, but the payoff is incredible. My FLF is now 6 feet tall and the centerpiece of my home.', verified: true },
        { author: 'Chris B.', rating: 4, date: '2026-01-14', title: 'Beautiful but demanding', body: 'Gorgeous plant. Just be prepared to give it consistent care - same spot, same water schedule.', verified: true },
        { author: 'Rachel S.', rating: 5, date: '2026-01-09', title: 'Sale price was amazing!', body: 'Got this on sale and it arrived in perfect condition. Already has new growth!', verified: true }
      ]
    }
  },
  {
    id: 4,
    title: 'Golden Pothos',
    handle: 'golden-pothos',
    price: 35.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80',
      'https://images.unsplash.com/photo-1598880940371-c756e015faf1?w=600&q=80'
    ],
    badge: null,
    categories: ['indoor-plants', 'low-light', 'easy-care'],
    description: 'The perfect trailing plant for shelves and hanging baskets. Golden Pothos is incredibly adaptable and can thrive in low light conditions. Its heart-shaped leaves with golden variegation brighten any corner.',
    care: {
      light: 'Low to bright indirect',
      water: 'When soil is dry',
      difficulty: 'Very Easy'
    },
    size: 'Small (trailing)',
    potSize: '4" pot',
    stock: 30,
    soldThisWeek: 52,
    frequentlyBoughtWith: [16, 14],
    reviews: {
      average: 4.9,
      count: 156,
      items: [
        { author: 'Jennifer L.', rating: 5, date: '2026-01-22', title: 'Grows like crazy!', body: 'This pothos has grown 2 feet in just 3 months. Perfect for adding greenery to any space.', verified: true },
        { author: 'Tom H.', rating: 5, date: '2026-01-16', title: 'Impossible to kill', body: 'I travel a lot and this plant just keeps thriving. Can\'t recommend enough for busy people.', verified: true },
        { author: 'Nina K.', rating: 5, date: '2026-01-11', title: 'Beautiful trailing vines', body: 'Perfect on my bookshelf. The golden variegation really pops against the green.', verified: true }
      ]
    }
  },
  {
    id: 5,
    title: 'Bird of Paradise',
    handle: 'bird-of-paradise',
    price: 125.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1598880940371-c756e015faf1?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1598880940371-c756e015faf1?w=600&q=80',
      'https://images.unsplash.com/photo-1593691509543-c55fb32e9de4?w=600&q=80'
    ],
    badge: 'New',
    categories: ['indoor-plants', 'large-plants'],
    description: 'Bring the tropics home with this stunning Bird of Paradise. Known for its large, banana-like leaves that create an instant vacation vibe. A bold statement plant that commands attention in any room.',
    care: {
      light: 'Bright direct to indirect',
      water: 'Weekly',
      difficulty: 'Moderate'
    },
    size: 'Large (5-6 ft)',
    potSize: '12" pot',
    stock: 8,
    soldThisWeek: 15,
    frequentlyBoughtWith: [3, 12],
    reviews: {
      average: 4.7,
      count: 43,
      items: [
        { author: 'Marco R.', rating: 5, date: '2026-01-19', title: 'Tropical paradise!', body: 'This plant transforms my living room into a resort. The leaves are massive and so dramatic.', verified: true },
        { author: 'Stephanie W.', rating: 5, date: '2026-01-13', title: 'Statement piece', body: 'Everyone who visits asks about this plant. It\'s absolutely stunning.', verified: true },
        { author: 'Kevin M.', rating: 4, date: '2026-01-07', title: 'Beautiful but needs space', body: 'Make sure you have room! This thing is huge and needs plenty of light.', verified: true }
      ]
    }
  },
  {
    id: 6,
    title: 'ZZ Plant',
    handle: 'zz-plant',
    price: 55.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=600&q=80',
      'https://images.unsplash.com/photo-1597055181300-e3633a917e5b?w=600&q=80'
    ],
    badge: null,
    categories: ['indoor-plants', 'low-light', 'easy-care'],
    description: 'The ZZ Plant is practically un-killable. With its waxy, dark green leaves, it thrives in low light and can go weeks without water. Perfect for offices, bedrooms, or any spot that other plants can\'t handle.',
    care: {
      light: 'Low to medium indirect',
      water: 'Every 2-3 weeks',
      difficulty: 'Very Easy'
    },
    size: 'Medium (2-3 ft)',
    potSize: '6" pot',
    stock: 18,
    soldThisWeek: 29,
    frequentlyBoughtWith: [2, 8],
    reviews: {
      average: 4.8,
      count: 72,
      items: [
        { author: 'Alice J.', rating: 5, date: '2026-01-21', title: 'Office plant perfection', body: 'My desk at work has zero natural light and this ZZ is thriving. Watered it twice in 2 months!', verified: true },
        { author: 'Brandon C.', rating: 5, date: '2026-01-15', title: 'Glossy and gorgeous', body: 'The leaves are so shiny and healthy. Great low-maintenance plant.', verified: true },
        { author: 'Carla V.', rating: 4, date: '2026-01-10', title: 'Slow but steady', body: 'Beautiful plant. Just know that growth is very slow - but it will look good the whole time!', verified: true }
      ]
    }
  },
  {
    id: 7,
    title: 'Rubber Plant',
    handle: 'rubber-plant',
    price: 48.00,
    comparePrice: 60.00,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80',
      'https://images.unsplash.com/photo-1620127682229-33388276e540?w=600&q=80'
    ],
    badge: 'Sale',
    categories: ['indoor-plants', 'easy-care'],
    description: 'The Rubber Plant features glossy, burgundy-tinged leaves that add a touch of sophistication to any space. Easy to care for and grows into a beautiful tree form over time.',
    care: {
      light: 'Medium to bright indirect',
      water: 'Weekly',
      difficulty: 'Easy'
    },
    size: 'Medium (2-3 ft)',
    potSize: '6" pot',
    stock: 3,
    saleEnds: '2026-02-08T23:59:59',
    soldThisWeek: 31,
    frequentlyBoughtWith: [1, 6],
    reviews: {
      average: 4.7,
      count: 58,
      items: [
        { author: 'Donna M.', rating: 5, date: '2026-01-18', title: 'Elegant and easy', body: 'The burgundy leaves are so sophisticated. Gets compliments from everyone.', verified: true },
        { author: 'Eric F.', rating: 5, date: '2026-01-12', title: 'Great sale price!', body: 'Snagged this on sale and it\'s perfect. Healthy and beautiful.', verified: true },
        { author: 'Fiona G.', rating: 4, date: '2026-01-06', title: 'Lovely but watch for dust', body: 'Beautiful plant. Just need to wipe the leaves occasionally as they collect dust.', verified: true }
      ]
    }
  },
  {
    id: 8,
    title: 'Peace Lily',
    handle: 'peace-lily',
    price: 42.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e9de4?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1593691509543-c55fb32e9de4?w=600&q=80',
      'https://images.unsplash.com/photo-1597055181300-e3633a917e5b?w=600&q=80'
    ],
    badge: null,
    categories: ['indoor-plants', 'low-light', 'pet-friendly'],
    description: 'The elegant Peace Lily produces beautiful white blooms and thrives in low light. One of the best air-purifying plants, it tells you when it needs water by drooping slightly.',
    care: {
      light: 'Low to medium indirect',
      water: 'When leaves droop slightly',
      difficulty: 'Easy'
    },
    size: 'Medium (1-2 ft)',
    potSize: '6" pot',
    stock: 22,
    soldThisWeek: 34,
    frequentlyBoughtWith: [11, 9],
    reviews: {
      average: 4.8,
      count: 93,
      items: [
        { author: 'Grace H.', rating: 5, date: '2026-01-20', title: 'Blooms beautifully!', body: 'The white flowers are so elegant. Bloomed within 3 weeks of arriving.', verified: true },
        { author: 'Henry I.', rating: 5, date: '2026-01-14', title: 'Tells you when it needs water', body: 'Love that this plant communicates! When it droops, I water, and it perks right back up.', verified: true },
        { author: 'Irene J.', rating: 4, date: '2026-01-08', title: 'Great air purifier', body: 'Bought for the air-purifying benefits. Beautiful bonus that it blooms!', verified: true }
      ]
    }
  },
  // Pet-Friendly Plants
  {
    id: 9,
    title: 'Boston Fern',
    handle: 'boston-fern',
    price: 38.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80'
    ],
    badge: 'Pet Safe',
    categories: ['indoor-plants', 'pet-friendly'],
    description: 'The classic Boston Fern with its lush, arching fronds. Completely safe for pets and adds a touch of Victorian elegance. Loves humidity and indirect light.',
    care: {
      light: 'Bright indirect light',
      water: 'Keep soil moist',
      difficulty: 'Moderate'
    },
    size: 'Medium (hanging)',
    potSize: '6" hanging pot',
    stock: 14,
    soldThisWeek: 19,
    frequentlyBoughtWith: [10, 11],
    reviews: {
      average: 4.5,
      count: 47,
      items: [
        { author: 'Julia K.', rating: 5, date: '2026-01-17', title: 'Safe for my cats!', body: 'Finally a beautiful plant that won\'t harm my fur babies. Love it in my bathroom.', verified: true },
        { author: 'Kyle L.', rating: 4, date: '2026-01-11', title: 'Needs humidity', body: 'Beautiful fern but needs regular misting. Perfect for bathrooms or humid areas.', verified: true },
        { author: 'Laura M.', rating: 5, date: '2026-01-05', title: 'Victorian elegance', body: 'Adds such a classic touch to my home. The fronds are so lush and full.', verified: true }
      ]
    }
  },
  {
    id: 10,
    title: 'Spider Plant',
    handle: 'spider-plant',
    price: 28.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80'
    ],
    badge: 'Pet Safe',
    categories: ['indoor-plants', 'pet-friendly', 'easy-care'],
    description: 'The Spider Plant is a classic houseplant that\'s completely pet-safe. It produces adorable "babies" that cascade down, making it perfect for hanging baskets. Excellent air purifier.',
    care: {
      light: 'Bright indirect light',
      water: 'When top inch is dry',
      difficulty: 'Very Easy'
    },
    size: 'Small (trailing)',
    potSize: '4" pot',
    stock: 35,
    soldThisWeek: 41,
    frequentlyBoughtWith: [4, 9],
    reviews: {
      average: 4.9,
      count: 112,
      items: [
        { author: 'Maria N.', rating: 5, date: '2026-01-22', title: 'Babies everywhere!', body: 'This plant propagates so easily. I now have 5 plants from this one mother plant!', verified: true },
        { author: 'Nathan O.', rating: 5, date: '2026-01-16', title: 'Pet and kid safe', body: 'Peace of mind knowing my pets and toddler can be around this plant safely.', verified: true },
        { author: 'Olivia P.', rating: 5, date: '2026-01-10', title: 'Classic for a reason', body: 'The quintessential houseplant. Easy, beautiful, and produces cute babies.', verified: true }
      ]
    }
  },
  {
    id: 11,
    title: 'Calathea Orbifolia',
    handle: 'calathea-orbifolia',
    price: 52.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=600&q=80'
    ],
    badge: 'Pet Safe',
    categories: ['indoor-plants', 'pet-friendly', 'low-light'],
    description: 'The stunning Calathea Orbifolia features large, round leaves with silver-green stripes. Safe for pets and loves humidity. Its leaves move throughout the day, following the light.',
    care: {
      light: 'Medium indirect light',
      water: 'Keep soil evenly moist',
      difficulty: 'Moderate'
    },
    size: 'Medium (1-2 ft)',
    potSize: '6" pot',
    stock: 9,
    soldThisWeek: 17,
    frequentlyBoughtWith: [8, 15],
    reviews: {
      average: 4.6,
      count: 38,
      items: [
        { author: 'Paula Q.', rating: 5, date: '2026-01-19', title: 'Living art!', body: 'The patterns on these leaves are incredible. Feels like having artwork in my home.', verified: true },
        { author: 'Quinn R.', rating: 4, date: '2026-01-13', title: 'Needs humidity', body: 'Beautiful but needs consistent humidity. I mist daily and it\'s thriving.', verified: true },
        { author: 'Rosa S.', rating: 5, date: '2026-01-07', title: 'The leaves dance!', body: 'So cool how the leaves move throughout the day. My kids love watching it.', verified: true }
      ]
    }
  },
  // Large Statement Plants
  {
    id: 12,
    title: 'Majesty Palm',
    handle: 'majesty-palm',
    price: 145.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1598880940371-c756e015faf1?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1598880940371-c756e015faf1?w=600&q=80'
    ],
    badge: null,
    categories: ['indoor-plants', 'large-plants', 'pet-friendly'],
    description: 'Transform your home into a tropical paradise with this elegant Majesty Palm. Its graceful, arching fronds create a resort-like atmosphere. Pet-friendly and air-purifying.',
    care: {
      light: 'Bright indirect light',
      water: 'Keep soil moist',
      difficulty: 'Moderate'
    },
    size: 'Large (5-6 ft)',
    potSize: '10" pot',
    stock: 6,
    soldThisWeek: 11,
    frequentlyBoughtWith: [5, 3],
    reviews: {
      average: 4.7,
      count: 29,
      items: [
        { author: 'Sam T.', rating: 5, date: '2026-01-21', title: 'Vacation at home!', body: 'This palm makes my living room feel like a tropical resort. Worth every penny.', verified: true },
        { author: 'Tina U.', rating: 5, date: '2026-01-15', title: 'Gorgeous and pet safe', body: 'Love that my cats can\'t harm themselves if they nibble on this beauty.', verified: true },
        { author: 'Uri V.', rating: 4, date: '2026-01-09', title: 'Needs attention', body: 'Stunning plant but needs consistent moisture. Great for plant enthusiasts.', verified: true }
      ]
    }
  },
  {
    id: 13,
    title: 'Dracaena Marginata',
    handle: 'dracaena-marginata',
    price: 78.00,
    comparePrice: 95.00,
    image: 'https://images.unsplash.com/photo-1632321097315-39bb03d28be5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1632321097315-39bb03d28be5?w=600&q=80'
    ],
    badge: 'Sale',
    categories: ['indoor-plants', 'large-plants', 'easy-care'],
    description: 'The Dragon Tree brings drama with its spiky leaves edged in red. Easy to care for and grows into a striking tree form. Perfect for adding height and interest to corners.',
    care: {
      light: 'Medium to bright indirect',
      water: 'Every 1-2 weeks',
      difficulty: 'Easy'
    },
    size: 'Large (4-5 ft)',
    potSize: '10" pot',
    stock: 4,
    saleEnds: '2026-02-05T23:59:59',
    soldThisWeek: 26,
    frequentlyBoughtWith: [7, 1],
    reviews: {
      average: 4.8,
      count: 51,
      items: [
        { author: 'Vera W.', rating: 5, date: '2026-01-20', title: 'Dramatic statement!', body: 'The red edges on the leaves are so striking. Perfect corner plant.', verified: true },
        { author: 'Will X.', rating: 5, date: '2026-01-14', title: 'Easy and elegant', body: 'Very low maintenance for such a beautiful plant. Highly recommend.', verified: true },
        { author: 'Xena Y.', rating: 4, date: '2026-01-08', title: 'Great sale find', body: 'Got this on sale - arrived healthy and looks amazing in my office.', verified: true }
      ]
    }
  },
  {
    id: 14,
    title: 'Philodendron Brasil',
    handle: 'philodendron-brasil',
    price: 32.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80'
    ],
    badge: 'New',
    categories: ['indoor-plants', 'easy-care', 'low-light'],
    description: 'The Philodendron Brasil is a vibrant trailing plant with heart-shaped leaves splashed with lime green variegation. Fast-growing and forgiving, it\'s perfect for beginners.',
    care: {
      light: 'Low to bright indirect',
      water: 'When top inch is dry',
      difficulty: 'Very Easy'
    },
    size: 'Small (trailing)',
    potSize: '4" pot',
    stock: 20,
    soldThisWeek: 33,
    frequentlyBoughtWith: [4, 16],
    reviews: {
      average: 4.9,
      count: 67,
      items: [
        { author: 'Yolanda Z.', rating: 5, date: '2026-01-23', title: 'Grows so fast!', body: 'This philodendron is a speed demon. Already doubled in size in 2 months!', verified: true },
        { author: 'Zach A.', rating: 5, date: '2026-01-17', title: 'Love the variegation', body: 'The lime green stripes are so cheerful. Brightens up my entire room.', verified: true },
        { author: 'Anna B.', rating: 5, date: '2026-01-11', title: 'Perfect starter plant', body: 'Bought this for my college dorm. Survives even when I forget to water it!', verified: true }
      ]
    }
  },
  {
    id: 15,
    title: 'Alocasia Polly',
    handle: 'alocasia-polly',
    price: 58.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=600&q=80'
    ],
    badge: null,
    categories: ['indoor-plants'],
    description: 'The dramatic Alocasia Polly features arrow-shaped leaves with striking silver veins. A true conversation starter that brings exotic beauty to any collection.',
    care: {
      light: 'Bright indirect light',
      water: 'Keep soil slightly moist',
      difficulty: 'Moderate'
    },
    size: 'Medium (1-2 ft)',
    potSize: '6" pot',
    stock: 7,
    soldThisWeek: 14,
    frequentlyBoughtWith: [11, 1],
    reviews: {
      average: 4.5,
      count: 34,
      items: [
        { author: 'Ben C.', rating: 5, date: '2026-01-18', title: 'Exotic beauty!', body: 'The silver veins on dark leaves are mesmerizing. True showpiece.', verified: true },
        { author: 'Carla D.', rating: 4, date: '2026-01-12', title: 'Stunning but finicky', body: 'Absolutely gorgeous but needs attention. Worth the effort for plant enthusiasts.', verified: true },
        { author: 'Dan E.', rating: 5, date: '2026-01-06', title: 'Conversation starter', body: 'Everyone asks about this plant. The leaves look almost alien!', verified: true }
      ]
    }
  },
  {
    id: 16,
    title: 'Marble Queen Pothos',
    handle: 'marble-queen-pothos',
    price: 38.00,
    comparePrice: null,
    image: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80'
    ],
    badge: 'Best Seller',
    categories: ['indoor-plants', 'easy-care', 'low-light'],
    description: 'The Marble Queen Pothos features stunning white and green marbled leaves. Just as easy to care for as golden pothos but with a more elegant, variegated look.',
    care: {
      light: 'Low to bright indirect',
      water: 'When soil is dry',
      difficulty: 'Very Easy'
    },
    size: 'Small (trailing)',
    potSize: '4" pot',
    stock: 28,
    soldThisWeek: 45,
    frequentlyBoughtWith: [4, 14],
    reviews: {
      average: 4.9,
      count: 98,
      items: [
        { author: 'Eva F.', rating: 5, date: '2026-01-22', title: 'Elegant variegation!', body: 'The white marbling is so beautiful. More elegant than the regular pothos.', verified: true },
        { author: 'Frank G.', rating: 5, date: '2026-01-16', title: 'Easy and gorgeous', body: 'Just as easy as golden pothos but looks so much more sophisticated.', verified: true },
        { author: 'Gina H.', rating: 5, date: '2026-01-10', title: 'My favorite plant', body: 'I have 3 of these now. They trail so beautifully and need minimal care.', verified: true }
      ]
    }
  }
];

// ============================================
// PRODUCT BUNDLES
// ============================================
const bundles = [
  {
    id: 'b1',
    title: 'Beginner Starter Pack',
    description: 'The perfect trio for new plant parents. Three easy-care plants that thrive on minimal attention.',
    products: [2, 4, 10],
    originalPrice: 108.00,
    bundlePrice: 89.00,
    savings: 19.00,
    image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=600&q=80'
  },
  {
    id: 'b2',
    title: 'Pet-Friendly Collection',
    description: 'Beautiful plants that are completely safe for your furry friends.',
    products: [9, 10, 11],
    originalPrice: 118.00,
    bundlePrice: 99.00,
    savings: 19.00,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80'
  },
  {
    id: 'b3',
    title: 'Low Light Lovers',
    description: 'Perfect for spaces with minimal natural light. Thrives in offices and dim corners.',
    products: [2, 6, 8],
    originalPrice: 142.00,
    bundlePrice: 119.00,
    savings: 23.00,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80'
  },
  {
    id: 'b4',
    title: 'Statement Maker Bundle',
    description: 'Transform your space with these stunning large plants.',
    products: [3, 5, 12],
    originalPrice: 359.00,
    bundlePrice: 299.00,
    savings: 60.00,
    image: 'https://images.unsplash.com/photo-1505066827145-34bde650cf41?w=600&q=80'
  },
  {
    id: 'b5',
    title: 'Trailing Vines Collection',
    description: 'Perfect for shelves and hanging baskets. Create a cascading jungle effect.',
    products: [4, 14, 16],
    originalPrice: 105.00,
    bundlePrice: 85.00,
    savings: 20.00,
    image: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=600&q=80'
  }
];

// Category metadata
const categories = {
  'indoor-plants': {
    title: 'Indoor Plants',
    description: 'Our full collection of beautiful indoor plants, from beginners to exotic specimens.',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&q=80'
  },
  'pet-friendly': {
    title: 'Pet-Friendly Plants',
    description: 'Plants that are safe for your furry friends. No worries, just greenery.',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80'
  },
  'low-light': {
    title: 'Low Light Plants',
    description: 'Perfect for dark corners, bathrooms, and offices with little natural light.',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80'
  },
  'easy-care': {
    title: 'Easy Care Plants',
    description: 'Beginner-friendly plants that thrive on neglect. Perfect for busy plant parents.',
    image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=600&q=80'
  },
  'large-plants': {
    title: 'Large Plants',
    description: 'Make a statement with these floor-standing beauties. Instant impact guaranteed.',
    image: 'https://images.unsplash.com/photo-1505066827145-34bde650cf41?w=600&q=80'
  }
};

// Helper functions
function getProductById(id) {
  return products.find(p => p.id === parseInt(id));
}

function getProductByHandle(handle) {
  return products.find(p => p.handle === handle);
}

function getProductsByCategory(category) {
  return products.filter(p => p.categories.includes(category));
}

function searchProducts(query) {
  const q = query.toLowerCase();
  return products.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  );
}

function formatPrice(price) {
  return '$' + price.toFixed(2);
}

function getBundleById(id) {
  return bundles.find(b => b.id === id);
}

function getFrequentlyBoughtWith(productId) {
  const product = getProductById(productId);
  if (!product || !product.frequentlyBoughtWith) return [];
  return product.frequentlyBoughtWith.map(id => getProductById(id)).filter(p => p);
}

function renderStars(rating, size = 16) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  let html = '';

  // Full stars
  for (let i = 0; i < fullStars; i++) {
    html += `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }

  // Half star
  if (hasHalf) {
    html += `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1">
      <defs><clipPath id="half"><rect x="0" y="0" width="12" height="24"/></clipPath></defs>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="none" stroke="currentColor"/>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" clip-path="url(#half)" fill="currentColor"/>
    </svg>`;
  }

  // Empty stars
  for (let i = 0; i < emptyStars; i++) {
    html += `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }

  return html;
}

function formatTimeRemaining(endDateStr) {
  const end = new Date(endDateStr);
  const now = new Date();
  const diff = end - now;

  if (diff <= 0) return null;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return {
    hours: hours.toString().padStart(2, '0'),
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0'),
    total: diff
  };
}
