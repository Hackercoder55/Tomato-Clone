export const mockRestaurants = [
  {
    id: 1,
    name: "Spicy Villa",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    cuisine: "North Indian, Chinese",
    rating: 4.5,
    deliveryTime: "30-40 min",
    priceForTwo: "₹500",
    menu: [
      { id: 101, name: "Butter Chicken", price: 350, description: "Rich creamy gravy with tender chicken", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80" },
      { id: 102, name: "Naan", price: 40, description: "Butter naan", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&q=80" },
      { id: 103, name: "Paneer Tikka", price: 280, description: "Spicy grilled cottage cheese", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80" },
      { id: 104, name: "Dal Makhani", price: 220, description: "Creamy black lentils slow cooked", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80" },
    ]
  },
  {
    id: 2,
    name: "Pizza Paradise",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    cuisine: "Italian, Fast Food",
    rating: 4.2,
    deliveryTime: "25-35 min",
    priceForTwo: "₹600",
    menu: [
      { id: 201, name: "Margherita Pizza", price: 250, description: "Classic cheese pizza", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80" },
      { id: 202, name: "Pasta Alfredo", price: 300, description: "White sauce pasta", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80" },
      { id: 203, name: "Pepperoni Pizza", price: 350, description: "Spicy pepperoni slices", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80" },
      { id: 204, name: "Garlic Bread", price: 120, description: "Cheesy garlic breadsticks", image: "https://images.unsplash.com/photo-1573140247632-f84660f67627?w=800&q=80" },
    ]
  },
  {
    id: 3,
    name: "Burger King",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
    cuisine: "Fast Food, American",
    rating: 4.1,
    deliveryTime: "20-30 min",
    priceForTwo: "₹350",
    menu: [
      { id: 301, name: "Whopper", price: 199, description: "Flame grilled burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80" },
      { id: 302, name: "Fries", price: 99, description: "Crispy salted fries", image: "https://images.unsplash.com/photo-1573080496987-8198cb147a71?w=800&q=80" },
      { id: 303, name: "Chicken Nuggets", price: 149, description: "Crispy fried chicken bites", image: "https://images.unsplash.com/photo-1562967960-f0d67007a1e4?w=800&q=80" },
      { id: 304, name: "Coke", price: 60, description: "Chilled soft drink", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&q=80" },
    ]
  },
  {
    id: 4,
    name: "Sushi Sensation",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
    cuisine: "Japanese, Asian",
    rating: 4.8,
    deliveryTime: "40-50 min",
    priceForTwo: "₹1200",
    menu: [
      { id: 401, name: "Salmon Sashimi", price: 600, description: "Fresh salmon slices", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=800&q=80" },
      { id: 402, name: "California Roll", price: 450, description: "Crab and avocado roll", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd43fb?w=800&q=80" },
      { id: 403, name: "Tempura Prawns", price: 550, description: "Crispy fried prawns", image: "https://images.unsplash.com/photo-1615557960916-5f4791effe9d?w=800&q=80" },
    ]
  },
  {
    id: 5,
    name: "Dessert Dreams",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    cuisine: "Desserts, Bakery",
    rating: 4.6,
    deliveryTime: "15-25 min",
    priceForTwo: "₹300",
    menu: [
      { id: 501, name: "Chocolate Cake", price: 150, description: "Rich dark chocolate slice", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80" },
      { id: 502, name: "Red Velvet Cupcake", price: 80, description: "Soft cupcake with cream cheese", image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&q=80" },
      { id: 503, name: "Donut", price: 60, description: "Glazed donut", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80" },
    ]
  }
];

export const mockUsers = [
  { id: 1, name: "Admin User", email: "admin", password: "admin123", role: "admin" },
  { id: 2, name: "Restaurant Owner", email: "restaurant", password: "rest123", role: "restaurant", restaurantId: 1 },
  { id: 3, name: "Customer", email: "user", password: "user123", role: "user" }
];

export const mockOrders = [
  { id: 1001, customer: "John Doe", items: ["Butter Chicken", "Naan"], total: 390, status: "Delivered", date: "2023-10-25" },
  { id: 1002, customer: "Jane Smith", items: ["Margherita Pizza"], total: 250, status: "Preparing", date: "2023-10-26" },
];
