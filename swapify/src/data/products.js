export const products = [
  // Electronics
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    location: "Ameerpet, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    description: "Sony WH-1000XM4, barely used, excellent condition",
    userId: 1,
    distance: 0.5
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    category: "Electronics",
    location: "Madhapur, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
    description: "Cherry MX Blue switches, RGB backlight",
    userId: 2,
    distance: 3.2
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Electronics",
    location: "Kukatpally, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    description: "Apple Watch Series 6, all accessories included",
    userId: 3,
    distance: 4.8
  },
  {
    id: 4,
    name: "Gaming Console",
    category: "Electronics",
    location: "Secunderabad, Hyderabad",
    condition: "Like New",
    status: "Swapped",
    image: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400",
    description: "PlayStation 5 with 2 controllers",
    userId: 5,
    distance: 6.1,
    review: { rating: 5, comment: "Amazing swap! Console works perfectly.", reviewer: "Rahul K" }
  },
  {
    id: 5,
    name: "Laptop Stand",
    category: "Electronics",
    location: "Kondapur, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    description: "Adjustable aluminum laptop stand",
    userId: 7,
    distance: 2.5
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    category: "Electronics",
    location: "Madhapur, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    description: "JBL Flip 5, waterproof, great sound",
    userId: 2,
    distance: 3.0
  },
  {
    id: 7,
    name: "Webcam HD",
    category: "Electronics",
    location: "Kukatpally, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400",
    description: "Logitech C920, perfect for online classes",
    userId: 7,
    distance: 4.5
  },
  {
    id: 8,
    name: "USB Hub",
    category: "Electronics",
    location: "Ameerpet, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400",
    description: "7-port USB 3.0 hub with power adapter",
    userId: 1,
    distance: 0.6
  },
  {
    id: 9,
    name: "Portable Charger",
    category: "Electronics",
    location: "Gachibowli, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400",
    description: "20000mAh power bank, fast charging",
    userId: 4,
    distance: 5.1
  },
  {
    id: 10,
    name: "Vintage Camera",
    category: "Electronics",
    location: "Madhapur, Hyderabad",
    condition: "Good",
    status: "Swapped",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400",
    description: "Canon AE-1, fully functional with lens",
    userId: 2,
    distance: 3.5,
    review: { rating: 4, comment: "Great camera for vintage photography!", reviewer: "Priya S" }
  },

  // Books
  {
    id: 11,
    name: "Programming Books Set",
    category: "Books",
    location: "Ameerpet, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
    description: "Collection of 5 programming books including Clean Code",
    userId: 1,
    distance: 0.7
  },
  {
    id: 12,
    name: "Fiction Novel Collection",
    category: "Books",
    location: "Kukatpally, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
    description: "10 bestselling fiction novels",
    userId: 3,
    distance: 4.3
  },
  {
    id: 13,
    name: "Engineering Textbooks",
    category: "Books",
    location: "Gachibowli, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400",
    description: "Complete set of 2nd year CSE textbooks",
    userId: 4,
    distance: 5.4
  },
  {
    id: 14,
    name: "Self-Help Books",
    category: "Books",
    location: "Banjara Hills, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
    description: "Atomic Habits, Think and Grow Rich, etc.",
    userId: 6,
    distance: 7.6
  },
  {
    id: 15,
    name: "Comic Book Collection",
    category: "Books",
    location: "Secunderabad, Hyderabad",
    condition: "Good",
    status: "Swapped",
    image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400",
    description: "Marvel and DC comics, 20+ issues",
    userId: 5,
    distance: 6.0,
    review: { rating: 5, comment: "Perfect condition! My kid loves them.", reviewer: "Amit P" }
  },

  // Fashion
  {
    id: 16,
    name: "Designer Handbag",
    category: "Fashion",
    location: "Banjara Hills, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
    description: "Authentic leather handbag, gently used",
    userId: 6,
    distance: 7.4
  },
  {
    id: 17,
    name: "Sneakers Collection",
    category: "Fashion",
    location: "Banjara Hills, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400",
    description: "Nike Air Max, size 9, barely worn",
    userId: 6,
    distance: 7.9
  },
  {
    id: 18,
    name: "Winter Jacket",
    category: "Fashion",
    location: "Ameerpet, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
    description: "North Face jacket, size M",
    userId: 1,
    distance: 0.7
  },
  {
    id: 19,
    name: "Sunglasses",
    category: "Fashion",
    location: "Banjara Hills, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400",
    description: "Ray-Ban Aviator, UV protection",
    userId: 6,
    distance: 7.5
  },
  {
    id: 20,
    name: "Formal Shoes",
    category: "Fashion",
    location: "Madhapur, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400",
    description: "Black leather formal shoes, size 10",
    userId: 2,
    distance: 3.2
  },

  // Sports
  {
    id: 21,
    name: "Yoga Mat",
    category: "Sports",
    location: "Kukatpally, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400",
    description: "Premium yoga mat with carrying bag",
    userId: 3,
    distance: 4.8
  },
  {
    id: 22,
    name: "Cricket Bat",
    category: "Sports",
    location: "Ameerpet, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400",
    description: "MRF cricket bat, English willow",
    userId: 1,
    distance: 0.5
  },
  {
    id: 23,
    name: "Badminton Racket",
    category: "Sports",
    location: "Kukatpally, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400",
    description: "Yonex racket with cover",
    userId: 3,
    distance: 4.6
  },
  {
    id: 24,
    name: "Gym Dumbbells",
    category: "Sports",
    location: "Madhapur, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400",
    description: "Set of 5kg dumbbells, pair",
    userId: 2,
    distance: 3.9
  },
  {
    id: 25,
    name: "Football",
    category: "Sports",
    location: "Kukatpally, Hyderabad",
    condition: "Like New",
    status: "Swapped",
    image: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=400",
    description: "Adidas football, size 5",
    userId: 3,
    distance: 4.3,
    review: { rating: 5, comment: "Great quality football!", reviewer: "Karthik M" }
  },

  // Home & Living
  {
    id: 26,
    name: "Table Lamp",
    category: "Home",
    location: "Ameerpet, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
    description: "Modern LED table lamp with dimmer",
    userId: 1,
    distance: 0.8
  },
  {
    id: 27,
    name: "Wall Clock",
    category: "Home",
    location: "Jubilee Hills, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400",
    description: "Vintage style wall clock",
    userId: 8,
    distance: 8.7
  },
  {
    id: 28,
    name: "Cushion Set",
    category: "Home",
    location: "Jubilee Hills, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
    description: "Set of 4 decorative cushions",
    userId: 8,
    distance: 8.4
  },
  {
    id: 29,
    name: "Coffee Maker",
    category: "Home",
    location: "Jubilee Hills, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400",
    description: "Automatic coffee maker, barely used",
    userId: 8,
    distance: 8.9
  },
  {
    id: 30,
    name: "Plant Pots Set",
    category: "Home",
    location: "Ameerpet, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400",
    description: "Ceramic plant pots, set of 5",
    userId: 1,
    distance: 0.6
  },

  // Art & Craft
  {
    id: 31,
    name: "Art Supplies Bundle",
    category: "Art",
    location: "Gachibowli, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400",
    description: "Professional grade paints, brushes, and canvas",
    userId: 4,
    distance: 5.3
  },
  {
    id: 32,
    name: "Sketchbook Set",
    category: "Art",
    location: "Gachibowli, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400",
    description: "Premium quality sketchbooks, 3 pieces",
    userId: 4,
    distance: 5.8
  },
  {
    id: 33,
    name: "Craft Tools Kit",
    category: "Art",
    location: "Gachibowli, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400",
    description: "Complete crafting tools set",
    userId: 4,
    distance: 5.7
  },

  // Musical Instruments
  {
    id: 34,
    name: "Acoustic Guitar",
    category: "Music",
    location: "Ameerpet, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400",
    description: "Yamaha acoustic guitar with bag",
    userId: 1,
    distance: 0.9
  },
  {
    id: 35,
    name: "Keyboard",
    category: "Music",
    location: "Secunderabad, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400",
    description: "Casio keyboard, 61 keys",
    userId: 5,
    distance: 6.2
  },
  {
    id: 36,
    name: "Ukulele",
    category: "Music",
    location: "Gachibowli, Hyderabad",
    condition: "Like New",
    status: "Swapped",
    image: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=400",
    description: "Soprano ukulele with case",
    userId: 4,
    distance: 5.4,
    review: { rating: 5, comment: "Beautiful sound quality!", reviewer: "Sneha R" }
  },

  // Tools
  {
    id: 37,
    name: "Power Tools Set",
    category: "Tools",
    location: "Kondapur, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400",
    description: "Complete drill set with case",
    userId: 7,
    distance: 2.8
  },
  {
    id: 38,
    name: "Toolbox",
    category: "Tools",
    location: "Ameerpet, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400",
    description: "Metal toolbox with basic tools",
    userId: 1,
    distance: 0.9
  },

  // Toys & Games
  {
    id: 39,
    name: "Board Games Set",
    category: "Games",
    location: "Secunderabad, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=400",
    description: "Monopoly, Chess, and Scrabble",
    userId: 5,
    distance: 6.5
  },
  {
    id: 40,
    name: "Puzzle Collection",
    category: "Games",
    location: "Secunderabad, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1587731556938-38755b4803a6?w=400",
    description: "1000 piece puzzles, set of 3",
    userId: 5,
    distance: 6.6
  },

  // Stationery
  {
    id: 41,
    name: "Notebook Bundle",
    category: "Stationery",
    location: "Kondapur, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400",
    description: "Premium notebooks, set of 10",
    userId: 7,
    distance: 2.7
  },
  {
    id: 42,
    name: "Pen Collection",
    category: "Stationery",
    location: "Ameerpet, Hyderabad",
    condition: "Like New",
    status: "Available",
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400",
    description: "Fountain pens and gel pens set",
    userId: 1,
    distance: 0.8
  },

  // Bags & Backpacks
  {
    id: 43,
    name: "Laptop Backpack",
    category: "Bags",
    location: "Banjara Hills, Hyderabad",
    condition: "Excellent",
    status: "Available",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    description: "Anti-theft laptop backpack, 15.6 inch",
    userId: 6,
    distance: 7.8
  },
  {
    id: 44,
    name: "Travel Bag",
    category: "Bags",
    location: "Madhapur, Hyderabad",
    condition: "Good",
    status: "Available",
    image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400",
    description: "Large travel duffel bag",
    userId: 2,
    distance: 3.4
  },
  {
    id: 45,
    name: "Gym Bag",
    category: "Bags",
    location: "Banjara Hills, Hyderabad",
    condition: "Like New",
    status: "Swapped",
    image: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=400",
    description: "Sports gym bag with shoe compartment",
    userId: 6,
    distance: 7.2,
    review: { rating: 4, comment: "Perfect size for gym essentials!", reviewer: "Vikram T" }
  }
];
