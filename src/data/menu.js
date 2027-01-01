export const categories = [
  {
    id: "burgers",
    tab: "BURGERS",
    title: "The Ember Burger",
    description: "Double smashed beef. Aged cheddar. House sauce.",
    price: 18,
    image: "/assets/burger-cutout.webp",
    fallback: "/assets/burger-cutout.png",
    cutout: "/assets/burger-cutout.webp",
    alt: "The Ember Burger with aged cheddar, lettuce, and tomato",
  },
  {
    id: "pizza",
    tab: "PIZZA",
    title: "The Margherita",
    description: "Tomato. Fior di latte. Fresh basil.",
    price: 22,
    image: "/assets/pizza-cutout.webp",
    fallback: "/assets/pizza-cutout.png",
    alt: "The Margherita pizza with fior di latte and basil",
  },
  {
    id: "steaks",
    tab: "STEAKS",
    title: "The Signature Ribeye",
    description: "Flame-seared. Brown butter. Thyme.",
    detail: "350 g",
    price: 42,
    image: "/assets/steak-cutout.webp",
    fallback: "/assets/steak-cutout.png",
    alt: "The Signature Ribeye with rosemary and cracked pepper",
    options: ["Medium rare", "Medium", "Well done"],
  },
];

export const visitInfo = {
  address: "18 Firestone Lane",
  city: "Downtown Dining District",
  hours: "Tue – Sun, 5:00 PM – 11:30 PM",
  phone: "+1 (212) 555-0148",
  email: "hello@ember.restaurant",
};
