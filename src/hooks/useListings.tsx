import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { loadJSON, saveJSON, uid } from '@/lib/storage';
import type { CarListing } from '@/types';

type Ctx = {
  listings: CarListing[];
  addListing: (data: Omit<CarListing, 'id' | 'createdAt'>) => void;
  removeListing: (id: string) => void;
};

const ListingsContext = createContext<Ctx>({
  listings: [],
  addListing: () => {},
  removeListing: () => {},
});

const SAMPLE: CarListing[] = [
  {
    id: 'sample-1',
    ownerEmail: 'demo@vccp.com',
    make: 'Ford',
    model: 'Mustang',
    year: 1967,
    trim: 'Fastback GT',
    bodyStyle: 'Coupe',
    mileage: 78500,
    price: 89500,
    vin: '7R02C168501',
    exteriorColor: 'Highland Green',
    interiorColor: 'Black',
    transmission: '4-Speed Manual',
    drivetrain: 'RWD',
    fuelType: 'Gasoline',
    engine: '390 V8',
    cylinders: '8',
    condition: 'Restored',
    titleStatus: 'Clean',
    description: 'Iconic Bullitt-style Fastback. Frame-off restoration completed in 2019. Matching numbers 390 V8 with Toploader 4-speed.',
    features: ['Matching Numbers', 'Restored', 'Service Records', 'Original Engine'],
    location: 'Los Angeles, CA',
    imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200',
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'sample-2',
    ownerEmail: 'demo@vccp.com',
    make: 'Chevrolet',
    model: 'Corvette',
    year: 1963,
    trim: 'Split Window',
    bodyStyle: 'Coupe',
    mileage: 54000,
    price: 145000,
    vin: '30837S100001',
    exteriorColor: 'Riverside Red',
    interiorColor: 'Saddle',
    transmission: '4-Speed Manual',
    drivetrain: 'RWD',
    fuelType: 'Gasoline',
    engine: '327 Fuelie',
    cylinders: '8',
    condition: 'Concours',
    titleStatus: 'Clean',
    description: 'The legendary Split Window Coupe. Numbers matching fuel-injected 327. Bloomington Gold certified.',
    features: ['Matching Numbers', 'Documented History', 'Original Engine', 'Owner\u2019s Manual'],
    location: 'Scottsdale, AZ',
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200',
    createdAt: Date.now() - 172800000,
  },
  {
    id: 'sample-3',
    ownerEmail: 'demo@vccp.com',
    make: 'Porsche',
    model: '911',
    year: 1973,
    trim: 'Carrera RS',
    bodyStyle: 'Coupe',
    mileage: 62000,
    price: 425000,
    vin: '9113600123',
    exteriorColor: 'Grand Prix White',
    interiorColor: 'Black',
    transmission: '5-Speed Manual',
    drivetrain: 'RWD',
    fuelType: 'Gasoline',
    engine: '2.7L Flat-6',
    cylinders: '6',
    condition: 'Excellent',
    titleStatus: 'Clean',
    description: 'Air-cooled icon. Original ducktail spoiler, lightweight panels. A true blue-chip investment.',
    features: ['Matching Numbers', 'Documented History', 'Service Records'],
    location: 'Monterey, CA',
    imageUrl: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200',
    createdAt: Date.now() - 259200000,
  },
];

export function ListingsProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<CarListing[]>([]);

  useEffect(() => {
    const saved = loadJSON<CarListing[] | null>('vccp_listings', null);
    if (saved && saved.length > 0) setListings(saved);
    else {
      setListings(SAMPLE);
      saveJSON('vccp_listings', SAMPLE);
    }
  }, []);

  const addListing = (data: Omit<CarListing, 'id' | 'createdAt'>) => {
    const newListing: CarListing = { ...data, id: uid(), createdAt: Date.now() };
    const next = [newListing, ...listings];
    setListings(next);
    saveJSON('vccp_listings', next);
  };

  const removeListing = (id: string) => {
    const next = listings.filter((l) => l.id !== id);
    setListings(next);
    saveJSON('vccp_listings', next);
  };

  return (
    <ListingsContext.Provider value={{ listings, addListing, removeListing }}>
      {children}
    </ListingsContext.Provider>
  );
}

export function useListings(): Ctx {
  return useContext(ListingsContext);
}
