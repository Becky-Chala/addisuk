export interface Item {
  id: string
  title: string
  price: number
  description: string
  image: string
  category: 'Phones' | 'Clothes' | 'Electronics' | 'Cars'
  seller: {
    name: string
    username: string
    avatar: string
  }
  createdAt: string
}

export const mockItems: Item[] = [
  {
    id: '1',
    title: 'iPhone 13 Pro - Excellent Condition',
    price: 799,
    description: 'Barely used iPhone 13 Pro in pristine condition. Includes original box and charger. Screen protector on device.',
    image: 'https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop',
    category: 'Phones',
    seller: {
      name: 'John Developer',
      username: 'johndev',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop',
    },
    createdAt: '2024-03-15',
  },
  {
    id: '2',
    title: 'Vintage Leather Jacket',
    price: 89,
    description: 'Classic black vintage leather jacket. Perfect condition, worn only a few times. Size M.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop',
    category: 'Clothes',
    seller: {
      name: 'Sarah Fashion',
      username: 'sarahfashion',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop',
    },
    createdAt: '2024-03-14',
  },
  {
    id: '3',
    title: 'Sony WH-1000XM5 Headphones',
    price: 349,
    description: 'Premium noise-canceling headphones. Full working condition, comes with carrying case and cable.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'Electronics',
    seller: {
      name: 'Tech Lover',
      username: 'techgeek',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop',
    },
    createdAt: '2024-03-13',
  },
  {
    id: '4',
    title: '2019 Honda Civic - Low Mileage',
    price: 16500,
    description: 'Well-maintained Honda Civic with 45,000 miles. Recent oil change, all services up to date. Clean title.',
    image: 'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=400&h=400&fit=crop',
    category: 'Cars',
    seller: {
      name: 'Mike Auto Sales',
      username: 'mikeauto',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop',
    },
    createdAt: '2024-03-12',
  },
  {
    id: '5',
    title: 'Samsung Galaxy S23 Ultra',
    price: 899,
    description: 'Latest flagship phone. Mint condition, screen protector applied. All original accessories included.',
    image: 'https://images.unsplash.com/photo-1511707267537-b85faf00021e?w=400&h=400&fit=crop',
    category: 'Phones',
    seller: {
      name: 'Mobile Guru',
      username: 'mobileguru',
      avatar: 'https://images.unsplash.com/photo-1501746074465-4cebaf45b800?w=40&h=40&fit=crop',
    },
    createdAt: '2024-03-11',
  },
  {
    id: '6',
    title: 'Designer Running Shoes',
    price: 120,
    description: 'New Nike Air Force 1s, never worn. Original packaging. Size 10.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Clothes',
    seller: {
      name: 'Sneaker Head',
      username: 'sneakerhead',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop',
    },
    createdAt: '2024-03-10',
  },
  {
    id: '7',
    title: 'MacBook Pro 14" M2 Max',
    price: 1999,
    description: '512GB storage, 16GB RAM. Apple Care until 2025. Perfect for development and design.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    category: 'Electronics',
    seller: {
      name: 'Dev Studio',
      username: 'devstudio',
      avatar: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=40&h=40&fit=crop',
    },
    createdAt: '2024-03-09',
  },
  {
    id: '8',
    title: 'Winter Jacket Collection',
    price: 150,
    description: 'Bundle of 3 winter jackets. All in great condition. Mix of colors and styles.',
    image: 'https://images.unsplash.com/photo-1539533057440-7a79c006dcc0?w=400&h=400&fit=crop',
    category: 'Clothes',
    seller: {
      name: 'Fashion Plus',
      username: 'fashionplus',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop',
    },
    createdAt: '2024-03-08',
  },
]

export const categories = ['All Categories', 'Phones', 'Clothes', 'Electronics', 'Cars'] as const
