
export type Category = 'Bingsu' | 'Savory' | 'Bakery' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: Category;
  image: string;
  popular?: boolean;
}

export interface CafeInfo {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    mon: string;
    tueSun: string;
  };
}
