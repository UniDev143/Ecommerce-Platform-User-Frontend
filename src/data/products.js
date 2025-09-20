const products = [
  {
    id: 1,
    name: "Apple iPhone 15 Pro",
    type: "ELECTRONICS",
    listedAt: "2025-09-01T10:00:00Z",
    description: "The latest iPhone with A18 Bionic chip, 6.1-inch OLED display, and triple camera system.",
    rating: 5,
    price: 1899,
    addToCart: false,
    images: [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg"
    ]
  },
  {
    id: 2,
    name: "Samsung Galaxy S25 Ultra",
    type: "ELECTRONICS",
    listedAt: "2025-08-28T09:30:00Z",
    description: "Flagship Samsung phone with 200MP camera, 12GB RAM, and 6.8-inch Dynamic AMOLED display.",
    rating: 5,
    price: 1799,
    addToCart: false,
    images: [
      "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-ultra-5g.jpg"
    ]
  },
  {
    id: 3,
    name: "Google Pixel 9",
    type: "ELECTRONICS",
    listedAt: "2025-08-15T12:00:00Z",
    description: "Google's latest Pixel with Tensor G4 chip, 120Hz OLED, and advanced AI camera features.",
    rating: 5,
    price: 999,
    addToCart: false,
    images: [
      "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8.jpg"
    ]
  },
  {
    id: 4,
    name: "OnePlus 13 Pro",
    type: "ELECTRONICS",
    listedAt: "2025-07-30T11:00:00Z",
    description: "Premium OnePlus device with Snapdragon 8 Gen 4, 16GB RAM, and 100W fast charging.",
    rating: 4,
    price: 899,
    addToCart: false,
    images: [
      "https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg"
    ]
  },
  {
    id: 5,
    name: "Xiaomi 15 Ultra",
    type: "ELECTRONICS",
    listedAt: "2025-07-20T14:00:00Z",
    description: "Xiaomi flagship with Leica camera, 2K AMOLED, and 120W HyperCharge.",
    rating: 4,
    price: 799,
    addToCart: false,
    images: [
      "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14-ultra.jpg"
    ]
  },
  {
    id: 6,
    name: "Sony WH-1000XM6 Headphones",
    type: "ELECTRONICS",
    listedAt: "2025-07-10T13:00:00Z",
    description: "Industry-leading noise cancelling headphones with 40-hour battery life.",
    rating: 5,
    price: 399,
    addToCart: false,
    images: [
      "https://m.media-amazon.com/images/I/61D4Z3yKPAL._AC_SL1500_.jpg"
    ]
  },
  {
    id: 7,
    name: "Apple MacBook Pro 16",
    type: "ELECTRONICS",
    listedAt: "2025-06-25T15:00:00Z",
    description: "Apple's most powerful laptop with M4 chip, Liquid Retina XDR display, and 32GB RAM.",
    rating: 5,
    price: 3499,
    addToCart: false,
    images: [
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp16-spacegray-select-202110?wid=1808&hei=1686&fmt=jpeg&qlt=80&.v=1632788574000"
    ]
  },
  {
    id: 8,
    name: "Dell XPS 15 2025",
    type: "ELECTRONICS",
    listedAt: "2025-06-20T10:30:00Z",
    description: "Premium Windows laptop with Intel Core Ultra 9, 32GB RAM, and OLED display.",
    rating: 4,
    price: 2599,
    addToCart: false,
    images: [
      "https://i.dell.com/sites/csimages/Video_Imagery/all/xps-15-9500-laptop.jpg"
    ]
  },
  {
    id: 9,
    name: "Samsung QLED 8K TV 75",
    type: "ELECTRONICS",
    listedAt: "2025-06-15T09:00:00Z",
    description: "Stunning 8K resolution, Quantum HDR, and Smart TV features.",
    rating: 5,
    price: 4999,
    addToCart: true,
    images: [
      "https://images.samsung.com/is/image/samsung/p6pim/levant/qa75qn900cuxzn/gallery/levant-qled-qn900cuxzn-535964849"
    ]
  },
  {
    id: 10,
    name: "Canon EOS R7 Mirrorless Camera",
    type: "ELECTRONICS",
    listedAt: "2025-06-10T08:00:00Z",
    description: "32MP APS-C sensor, 4K60 video, and advanced autofocus for creators.",
    rating: 4,
    price: 1499,
    addToCart: true,
    images: [
      "https://m.media-amazon.com/images/I/81k6ZyJQpGL._AC_SL1500_.jpg"
    ]
  },
];

// Generate 90 more dummy products with random types and whole number ratings
const types = [
  "FASHION",
  "ELECTRONICS",
  "BAGS",
  "FOOTWEAR",
  "GROCERIES",
  "BEAUTY",
  "WELLNESS"
];

for (let i = 11; i <= 100; i++) {
  products.push({
    id: i,
    name: `Sample Product ${i}`,
    type: types[i % types.length],
    listedAt: `2025-06-${(i % 28 + 1).toString().padStart(2, '0')}T10:00:00Z`,
    description: `This is a description for Sample Product ${i}. It is a high-quality item with excellent features and value.`,
    rating: Math.floor(Math.random() * 3 + 2), // 2 to 5  
    price: Math.floor(Math.random() * 2000 + 100),
    addToCart: false,
    images: [
      `https://picsum.photos/seed/product${i}/400/400`
    ]
  });
}

export default products;