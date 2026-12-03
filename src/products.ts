export type Product = {
    id: number;
    title: string;
    price: number;
    image: string;
};

export const products: Product[] = [
    {
    id: 1,
    title: 'Бургер',
    price: 500,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80',
  },
  {
    id: 2,
    title: 'Картошка',
    price: 200,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80',
  },
  {
    id: 3,
    title: 'Кола',
    price: 150,
    image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80',
  },
];