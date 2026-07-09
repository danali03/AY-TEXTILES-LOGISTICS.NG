export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Luxury Swiss Lace",
    category: "Lace",
    price: 400000,
    image: "/images/lace.jpg",
    featured: true,
  },
  {
    id: 2,
    name: "Premium Senator Material",
    category: "Senator",
    price: 25000,
    image: "/images/senator.jpg",
    featured: true,
  },
  {
    id: 3,
    name: "Arizona Luxury Fabric",
    category: "Cotton",
    price: 20000,
    image: "/images/arizona.jpg",
    featured: true,
  },
  {
    id: 4,
    name: "Bruno Lace",
    category: "Luxury",
    price: 400000,
    image: "/images/bruno.jpg",
    featured: true,
  },
];