
import { MenuItem, CafeInfo } from './types';

export const GOOGLE_MAPS_MENU_URL = "https://www.google.com/maps/place/Snowa+Cafe/@35.0666637,-90.3342517,10z/data=!4m11!1m2!2m1!1scafes!3m7!1s0x887f999ff101efe7:0xe13c9fc95e82ed01!8m2!3d35.0666637!4d-89.7574695!10e9!15sCgVjYWZlc1oHIgVjYWZlc5IBBGNhZmWaASNDaFpEU1VoTk1HOW5TMFZKUTBGblRVTkJjblpsWTBabkVBReABAPoBBAgLED0!16s%2Fg%2F11wjqlmhrg?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D";

export const CAFE_INFO: CafeInfo = {
  name: "Snowa Cafe",
  tagline: "\"With Snow\" Korean Cafe",
  address: "9155 Poplar Ave STE 16, Germantown, TN 38138",
  phone: "(901) 623-7230",
  email: "snowa.memphis@gmail.com",
  hours: {
    mon: "Closed",
    tueSun: "11:00 AM - 9:00 PM"
  }
};

export const MENU_ITEMS: MenuItem[] = [
  // Bingsu
  {
    id: 'b1',
    name: 'Mango Bingsu',
    description: 'Snowy milk ice topped with fresh ripe mango chunks, mango puree, and sweet condensed milk.',
    price: '$14.95',
    category: 'Bingsu',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'b2',
    name: 'Strawberry Bingsu',
    description: 'Refreshing shaved milk ice layered with fresh seasonal strawberries, syrup, and a scoop of vanilla ice cream.',
    price: '$14.95',
    category: 'Bingsu',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'b6',
    name: 'Honeydew Bingsu',
    description: 'Exotic and refreshing honeydew melon scoops on our signature milk snow with a hint of honey.',
    price: '$15.50',
    category: 'Bingsu',
    image: 'https://images.unsplash.com/photo-1543158034-718227092329?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b3',
    name: 'Injeolmi Bingsu',
    description: 'Traditional Korean shaved ice with roasted soybean powder, chewy rice cakes (tteok), and sliced almonds.',
    price: '$13.95',
    category: 'Bingsu',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'b4',
    name: 'Oreo Bingsu',
    description: 'A decadent blend of milk snow, crushed Oreo cookies, chocolate syrup, and whipped cream.',
    price: '$13.95',
    category: 'Bingsu',
    image: 'https://images.unsplash.com/photo-1582719202047-76d3432ee323?auto=format&fit=crop&q=80&w=800'
  },
  // Savory
  {
    id: 's1',
    name: 'Classic Kimbap',
    description: 'Steamed rice and various ingredients like egg, carrot, cucumber, and pickled radish rolled in dried seaweed.',
    price: '$11.50',
    category: 'Savory',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 's4',
    name: 'Kimchi Fried Rice',
    description: 'Spicy, tangy fried rice with aged kimchi, topped with a perfectly fried sunny-side-up egg.',
    price: '$12.95',
    category: 'Savory',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'Bulgogi Cupbap',
    description: 'Marinated ribeye beef bulgogi served over rice with fresh greens and a signature sauce.',
    price: '$13.95',
    category: 'Savory',
    image: 'https://images.unsplash.com/photo-1512058560366-cd242d4536ee?auto=format&fit=crop&q=80&w=800'
  },
  // Bakery
  {
    id: 'bk1',
    name: 'Boonguh Bbang (Taiyaki)',
    description: 'Warm fish-shaped pastry filled with your choice of Sweet Red Bean, Custard, or Nutella. (Set of 3)',
    price: '$5.50',
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1627931440733-40e83e66050a?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'bk2',
    name: 'Classic Croffle',
    description: 'A crispy croissant-waffle hybrid topped with maple syrup and powdered sugar.',
    price: '$6.50',
    category: 'Bakery',
    image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800'
  },
  // Drinks
  {
    id: 'd1',
    name: 'Dalgona Iced Latte',
    description: 'Creamy iced milk topped with a thick layer of whipped honeycomb coffee foam.',
    price: '$6.95',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1594132225292-05f7324bb68e?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'd3',
    name: 'Taro Latte',
    description: 'Sweet and creamy purple yam latte, served iced or hot. A fan favorite.',
    price: '$6.25',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd2',
    name: 'Matcha Latte',
    description: 'Premium grade Japanese matcha whisked with your choice of milk.',
    price: '$6.00',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1544331585-348cb7af65b5?auto=format&fit=crop&q=80&w=800'
  }
];
