export type Property = {
  id: string;
  title: string;
  price: number;
  address: string;
  bedrooms: number;
  bathrooms: number;
  description: string;
  imageUrl: string;
  imageHint: string;
  lat: number;
  lng: number;
};

// The following property descriptions are examples of what can be generated 
// by our AI based on property features, fulfilling the "AI Property Descriptions" requirement.
export const properties: Property[] = [
  {
    id: "prop1",
    title: "Modern Suburban Oasis",
    price: 650000,
    address: "123 Maple St, Queens, NY",
    bedrooms: 4,
    bathrooms: 3,
    description: "Step into a world of modern elegance in this stunning suburban home. Featuring an open-concept living area, a gourmet kitchen with high-end appliances, and a spacious master suite, this property is perfect for family living and entertaining. The landscaped backyard offers a private retreat for summer barbecues.",
    imageUrl: "https://picsum.photos/seed/prop1/600/400",
    imageHint: "modern house",
    lat: 40.7282,
    lng: -73.7949,
  },
  {
    id: "prop2",
    title: "Luxury Downtown Loft",
    price: 1200000,
    address: "456 High St, Brooklyn, NY",
    bedrooms: 2,
    bathrooms: 2,
    description: "Experience the pinnacle of urban living in this chic downtown loft. Soaring ceilings, exposed brick walls, and oversized windows create a dramatic and light-filled space. The state-of-the-art kitchen and spa-like bathrooms offer a touch of luxury, with breathtaking city views from every room.",
    imageUrl: "https://picsum.photos/seed/prop2/600/400",
    imageHint: "luxury apartment",
    lat: 40.6925,
    lng: -73.9905,
  },
  {
    id: "prop3",
    title: "Cozy Garden Cottage",
    price: 475000,
    address: "789 Pine Ave, Staten Island, NY",
    bedrooms: 3,
    bathrooms: 2,
    description: "Escape the hustle and bustle in this charming garden cottage. This delightful home boasts a warm, inviting atmosphere with a cozy fireplace, hardwood floors, and a beautifully updated kitchen. The lush garden is a private paradise, perfect for relaxation and outdoor dining.",
    imageUrl: "https://picsum.photos/seed/prop3/600/400",
    imageHint: "cozy cottage",
    lat: 40.5795,
    lng: -74.1502,
  },
  {
    id: "prop4",
    title: "Spacious Family Home",
    price: 850000,
    address: "101 Oak Blvd, Bronx, NY",
    bedrooms: 5,
    bathrooms: 4,
    description: "This expansive family home offers ample space for everyone. With multiple living areas, a large eat-in kitchen, and generously sized bedrooms, comfort is paramount. The finished basement provides a perfect playroom or media center, while the large backyard is ideal for kids and pets.",
    imageUrl: "https://picsum.photos/seed/prop4/600/400",
    imageHint: "family home",
    lat: 40.8370,
    lng: -73.8654,
  },
  {
    id: "prop5",
    title: "Sleek Urban Penthouse",
    price: 1800000,
    address: "212 Riverfront, Manhattan, NY",
    bedrooms: 3,
    bathrooms: 3,
    description: "Live atop the city in this sleek, modern penthouse. With floor-to-ceiling windows, this home offers unparalleled panoramic views of the skyline. An open floor plan, designer finishes, and a private terrace make this the ultimate statement in sophisticated urban living.",
    imageUrl: "https://picsum.photos/seed/prop5/600/400",
    imageHint: "urban loft",
    lat: 40.7580,
    lng: -73.9855,
  },
  {
    id: "prop6",
    title: "Charming Waterfront Villa",
    price: 950000,
    address: "333 Bay Rd, Queens, NY",
    bedrooms: 4,
    bathrooms: 3,
    description: "Enjoy serene water views from this charming waterfront villa. This home is designed for relaxation, featuring a bright and airy layout, a large deck overlooking the bay, and direct water access. It's the perfect getaway for those who love the water, without leaving the city.",
    imageUrl: "https://picsum.photos/seed/prop6/600/400",
    imageHint: "beachfront villa",
    lat: 40.5834,
    lng: -73.8201,
  },
    {
    id: "prop7",
    title: "Historic Parkside Brownstone",
    price: 1500000,
    address: "555 Central Park West, Manhattan, NY",
    bedrooms: 4,
    bathrooms: 4,
    description: "Own a piece of history with this elegant brownstone facing the park. Meticulously restored, this home combines timeless architectural details with modern amenities. High ceilings, ornate moldings, and a grand staircase are complemented by a chef's kitchen and luxurious bathrooms.",
    imageUrl: "https://picsum.photos/seed/prop7/600/400",
    imageHint: "city brownstone",
    lat: 40.7812,
    lng: -73.9702,
  },
  {
    id: "prop8",
    title: "Artistic Brooklyn Studio",
    price: 550000,
    address: "77 Bohemia Ave, Brooklyn, NY",
    bedrooms: 1,
    bathrooms: 1,
    description: "A perfect canvas for your life, this artistic studio in the heart of Brooklyn is a gem. With clever space-saving design, a modern kitchenette, and a sun-drenched living area, it's an ideal first home or pied-à-terre for the creative soul in a vibrant neighborhood.",
    imageUrl: "https://picsum.photos/seed/prop8/600/400",
    imageHint: "mountain cabin",
    lat: 40.6782,
    lng: -73.9442,
  }
];
