# 🔄 Swapify - Campus Exchange Marketplace

**Swap Smart, Live Sustainable** - Your trusted platform for exchanging products with fellow students!

## ✨ Features

### 🎯 Core Functionality
- **Product Exchange System** - List items you want to swap and browse what others are offering
- **Geolocation Filtering** - Find products near you using your current location
- **Smart Filtering** - Filter by location and category to find exactly what you need
- **Request System** - Send swap requests with your offer, contact details, and preferred meeting location
- **Review System** - Rate and review completed swaps to build trust in the community

### 🎨 Design & UI
- **Modern Theme** - Beautiful fusion of blue, green, and orange colors
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Advanced Animations** - Smooth transitions, hover effects, and loading animations
- **Instagram-Style Profile** - Clean, modern profile pages with tabs and stats
- **Floating Navigation** - Easy access to main features from anywhere
- **Hero Section** - Eye-catching landing with catchy slogans

### 📱 Pages & Components
1. **Home Page**
   - Hero section with animated elements
   - Stats showcase
   - Geolocation-based product sorting
   - Available products grid
   - Recently swapped products with reviews
   - How it works section
   - Call-to-action section

2. **Profile Page**
   - Instagram-style layout
   - Profile picture with gradient border
   - User stats (products, swaps, rating, followers)
   - Tabbed interface (Products / Swapped)
   - Product grid view

3. **Product Cards**
   - Distance badges (when geolocation enabled)
   - Status badges (Available/Swapped)
   - Review cards for swapped items
   - Smooth hover effects
   - Quick swap request button

4. **Navigation**
   - Sticky top navbar
   - Floating bottom navigation
   - Mobile-responsive menu

5. **Footer**
   - Quick links
   - Categories
   - Support links
   - Social media icons

### 📦 Product Categories
- Electronics (Headphones, Keyboards, Watches, etc.)
- Books (Programming, Fiction, Textbooks, etc.)
- Fashion (Bags, Shoes, Accessories, etc.)
- Sports (Yoga mats, Cricket bats, Gym equipment, etc.)
- Home & Living (Lamps, Clocks, Coffee makers, etc.)
- Art & Craft
- Musical Instruments
- Tools
- Games & Toys
- Stationery
- Bags & Backpacks

### 🎯 Product Data
- **45+ Products** across multiple categories
- Each product includes:
  - Name, category, location
  - Condition (Like New, Good, Excellent)
  - Status (Available, Swapped)
  - High-quality images
  - Distance from user (when geolocation enabled)
  - Reviews (for swapped items)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd swapify
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 🛠️ Tech Stack

- **React.js** - Frontend framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling (v4)
- **Vite** - Build tool
- **TypeScript** - Type safety

## 🎨 Theme Colors

- **Primary Blue**: `#3b82f6`
- **Secondary Green**: `#10b981`
- **Accent Orange**: `#f97316`
- **Dark**: `#1e293b`

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

## 🌟 Key Features Explained

### Geolocation
Click the "Find Nearby" button to enable location-based sorting. Products will be sorted by distance from your current location.

### Swap Request Flow
1. Browse available products
2. Click "Request Swap" on a product
3. Select your product to offer in exchange
4. Fill in contact details and preferred meeting location
5. Add a message to the owner
6. Submit request

### Review System
After completing a swap, users can leave reviews with:
- Star rating (1-5)
- Written feedback
- Reviewer name

## 📂 Project Structure

```
swapify/
├── src/
│   ├── components/
│   │   ├── ChatBox.jsx
│   │   ├── Filter.jsx
│   │   ├── FloatingNav.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProfileCard.jsx
│   │   └── SwapModal.jsx
│   ├── context/
│   │   └── AppContext.jsx
│   ├── data/
│   │   ├── chats.js
│   │   ├── products.js (45+ products)
│   │   └── users.js
│   ├── pages/
│   │   ├── Chat.jsx
│   │   ├── Home.jsx
│   │   ├── Profile.jsx
│   │   ├── RequestForm.jsx
│   │   └── Requests.jsx
│   ├── index.css
│   └── main.tsx
├── public/
├── index.html
├── package.json
└── vite.config.js
```

## 🎯 Future Enhancements

- Real-time chat functionality
- Push notifications for swap requests
- Advanced search with filters
- User authentication
- Product image upload
- Rating and review system expansion
- Wishlist feature
- Swap history tracking
- Admin dashboard

## 🤝 Contributing

This is a college project focused on sustainable product exchange among students. Feel free to fork and enhance!

## 📄 License

MIT License - Feel free to use this project for learning and development.

## 💡 About

Swapify helps college students exchange products they don't need for things they want. It promotes:
- **Sustainability** - Reduce waste by reusing products
- **Community** - Connect with fellow students
- **Savings** - Save money by swapping instead of buying
- **Convenience** - Find nearby products easily

---

Made with 💚 for sustainable campus living!
