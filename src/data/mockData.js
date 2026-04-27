export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: 'Cpu' },
  { id: 'jewelery', name: 'Jewelry', icon: 'Gem' },
  { id: "men's clothing", name: "Men's Clothing", icon: 'User' },
  { id: "women's clothing", name: "Women's Clothing", icon: 'UserCircle' },
];

export const BANNERS = [
  {
    id: 1,
    title: "Grab Your Favorites!",
    subtitle: "Up to 50% Off on this season's hottest picks. Don't miss out!",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
    color: "from-blue-600 to-purple-700"
  },
  {
    id: 2,
    title: "Next-Gen Tech is Here",
    subtitle: "Upgrade your lifestyle with our premium electronics collection.",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=1200",
    color: "from-purple-600 to-indigo-700"
  },
  {
    id: 3,
    title: "Timeless Elegance",
    subtitle: "Shine bright with our exclusive jewelry and accessories.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200",
    color: "from-indigo-600 to-blue-700"
  }
];

export const FLASH_SALE_END = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
