export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export const mockProducts: Product[] = [
  { id: '1', name: 'Ceai Trandafiri', price: 20, image: '/1.jpg' },
  { id: '2', name: 'Hanorac Mov', price: 35, image: '/2.jpg' },
  { id: '3', name: 'Caiet', price: 50, image: '/3.jpg' },
];
