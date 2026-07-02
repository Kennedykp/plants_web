export type Product = {
  slug: string;
  name: string;
  latin: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  light: string;
  care: string;
  image: string;
  imagePosition: string;
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    slug: "rubber-plant",
    name: "Rubber Plant",
    latin: "Ficus Elastica",
    price: 49,
    rating: 4.9,
    reviews: 128,
    category: "Large Plants",
    light: "Bright indirect",
    care: "Easy",
    image: "/assets/product-trio.png",
    imagePosition: "left center",
    description:
      "A sculptural, resilient plant with deep glossy leaves and a quiet architectural presence.",
    details: ["Nursery-grown in California", "Ships in a mineral nursery pot", "Pet caution: not for nibblers"]
  },
  {
    slug: "bird-of-paradise",
    name: "Bird of Paradise",
    latin: "Strelitzia Nicolai",
    price: 89,
    rating: 4.8,
    reviews: 94,
    category: "Statement Plants",
    light: "Bright direct",
    care: "Moderate",
    image: "/assets/product-trio.png",
    imagePosition: "center center",
    description:
      "Tall, sculptural leaves create instant canopy energy in rooms with generous light.",
    details: ["Best for sunny rooms", "Includes first-month care card", "Pairs with tall stone planters"]
  },
  {
    slug: "heartleaf-philodendron",
    name: "Heartleaf Philodendron",
    latin: "Philodendron Hederaceum",
    price: 39,
    rating: 4.9,
    reviews: 173,
    category: "Trailing Plants",
    light: "Low to medium",
    care: "Easy",
    image: "/assets/product-trio.png",
    imagePosition: "right center",
    description:
      "Soft trailing vines for shelves, mantels, and rooms that need gentle movement.",
    details: ["Tolerates lower light", "Fast-growing when trained", "Ships with moss pin supports"]
  },
  {
    slug: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    latin: "Monstera Deliciosa",
    price: 79,
    rating: 5,
    reviews: 211,
    category: "Best Sellers",
    light: "Bright indirect",
    care: "Easy",
    image: "/assets/hero-monstera.png",
    imagePosition: "right center",
    description:
      "Our signature fenestrated Monstera, chosen for balanced leaf shape and full growth.",
    details: ["Hand-selected leaf structure", "Arrives with a coir support", "Ideal for living rooms"]
  },
  {
    slug: "snake-plant",
    name: "Snake Plant",
    latin: "Dracaena Trifasciata",
    price: 45,
    rating: 4.7,
    reviews: 116,
    category: "Low Light",
    light: "Low to bright",
    care: "Very easy",
    image: "/assets/product-trio.png",
    imagePosition: "left center",
    description:
      "Clean vertical lines, minimal watering, and a composed silhouette for compact spaces.",
    details: ["Thrives with little attention", "Great for bedrooms", "Ships in a charcoal grow pot"]
  }
];

export const collections = [
  {
    title: "Living Sculptures",
    description: "Timeless shapes with gallery-scale presence.",
    image: "/assets/hero-monstera.png"
  },
  {
    title: "Urban Jungle",
    description: "Layered greens for apartment living.",
    image: "/assets/product-trio.png"
  },
  {
    title: "Low Light",
    description: "Quiet beauty for shaded rooms.",
    image: "/assets/care-lifestyle.png"
  }
];

export const categories = ["Large Plants", "Small Plants", "Pet Friendly", "Low Light", "Plant Care", "Accessories"];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
