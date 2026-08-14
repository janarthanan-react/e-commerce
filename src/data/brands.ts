import { Brand } from '@/types';
import { brandLogo } from '@/utils/images';

export const brands: Brand[] = [
  { id: 'b1', name: 'Apple', slug: 'apple', logo: brandLogo('apple'), description: 'Premium tech, iconic design.', productCount: 12, rating: 4.8, established: 1976, tagline: 'Think different.' },
  { id: 'b2', name: 'Samsung', slug: 'samsung', logo: brandLogo('samsung'), description: 'Innovation for everyone.', productCount: 18, rating: 4.6, established: 1938, tagline: 'Do what you can’t.' },
  { id: 'b3', name: 'Sony', slug: 'sony', logo: brandLogo('sony'), description: 'Beyond electronics.', productCount: 12, rating: 4.7, established: 1946, tagline: 'Be moved.' },
  { id: 'b4', name: 'Nike', slug: 'nike', logo: brandLogo('nike'), description: 'Just do it.', productCount: 16, rating: 4.6, established: 1964, tagline: 'Just Do It.' },
  { id: 'b5', name: 'Adidas', slug: 'adidas', logo: brandLogo('adidas'), description: 'Impossible is nothing.', productCount: 14, rating: 4.5, established: 1949, tagline: 'Impossible is Nothing.' },
  { id: 'b6', name: 'Puma', slug: 'puma', logo: brandLogo('puma'), description: 'Forever faster.', productCount: 12, rating: 4.5, established: 1948, tagline: 'Forever Faster.' },
  { id: 'b7', name: 'Dell', slug: 'dell', logo: brandLogo('dell'), description: 'Technology for the future.', productCount: 10, rating: 4.5, established: 1984, tagline: 'Be a force for good.' },
  { id: 'b8', name: 'HP', slug: 'hp', logo: brandLogo('hp'), description: 'Keep reinventing.', productCount: 10, rating: 4.4, established: 1939, tagline: 'Keep reinventing.' },
  { id: 'b9', name: 'Lenovo', slug: 'lenovo', logo: brandLogo('lenovo'), description: 'Smarter technology, better world.', productCount: 10, rating: 4.4, established: 1984, tagline: 'Smarter technology.' },
  { id: 'b10', name: 'OnePlus', slug: 'oneplus', logo: brandLogo('oneplus'), description: 'Never settle.', productCount: 8, rating: 4.7, established: 2013, tagline: 'Never Settle.' },
  { id: 'b11', name: 'Xiaomi', slug: 'xiaomi', logo: brandLogo('xiaomi'), description: 'Innovation for everyone.', productCount: 12, rating: 4.4, established: 2010, tagline: 'Innovation for all.' },
  { id: 'b12', name: 'Realme', slug: 'realme', logo: brandLogo('realme'), description: 'Dare to leap.', productCount: 8, rating: 4.3, established: 2018, tagline: 'Dare to Leap.' },
  { id: 'b13', name: 'Levi\'s', slug: 'levis', logo: brandLogo('levis'), description: 'Original denim heritage.', productCount: 10, rating: 4.5, established: 1853, tagline: 'Live in Levi\'s.' },
  { id: 'b14', name: 'Titan', slug: 'titan', logo: brandLogo('titan'), description: 'Timeless elegance.', productCount: 8, rating: 4.6, established: 1984, tagline: 'Elegance forever.' },
  { id: 'b15', name: 'Dyson', slug: 'dyson', logo: brandLogo('dyson'), description: 'Invented technology.', productCount: 6, rating: 4.8, established: 1991, tagline: 'Think different.' },
  { id: 'b16', name: 'boAt', slug: 'boat', logo: brandLogo('boat'), description: 'Lifestyle audio & wearables.', productCount: 12, rating: 4.4, established: 2014, tagline: 'BoAt — Do what floats.' },
  { id: 'b17', name: 'JBL', slug: 'jbl', logo: brandLogo('jbl'), description: 'Hear the difference.', productCount: 8, rating: 4.5, established: 1946, tagline: 'Hear the difference.' },
  { id: 'b18', name: 'Lakme', slug: 'lakme', logo: brandLogo('lakme'), description: 'India\'s beauty expert.', productCount: 10, rating: 4.4, established: 1952, tagline: 'India\'s beauty expert.' },
  { id: 'b19', name: 'Himalaya', slug: 'himalaya', logo: brandLogo('himalaya'), description: 'Wellness from the Himalayas.', productCount: 10, rating: 4.5, established: 1930, tagline: 'Pure Herbs, Healthy Life.' },
  { id: 'b20', name: 'Amul', slug: 'amul', logo: brandLogo('amul'), description: 'The taste of India.', productCount: 10, rating: 4.7, established: 1946, tagline: 'The Taste of India.' },
  { id: 'b21', name: 'Nestle', slug: 'nestle', logo: brandLogo('nestle'), description: 'Good food, good life.', productCount: 12, rating: 4.6, established: 1866, tagline: 'Good Food, Good Life.' },
  { id: 'b22', name: 'Puma Sport', slug: 'puma-sport', logo: brandLogo('puma-sport'), description: 'Forever faster.', productCount: 8, rating: 4.5, established: 1948, tagline: 'Forever Faster.' },
  { id: 'b23', name: 'Fastrack', slug: 'fastrack', logo: brandLogo('fastrack'), description: 'Youthful, bold accessories.', productCount: 6, rating: 4.3, established: 1998, tagline: 'Move On.' },
  { id: 'b24', name: 'Casio', slug: 'casio', logo: brandLogo('casio'), description: 'Time that defines you.', productCount: 6, rating: 4.6, established: 1946, tagline: 'Time is your style.' },
  { id: 'b25', name: 'Janzo', slug: 'janzo', logo: brandLogo('janzo'), description: 'Our very own premium brand.', productCount: 20, rating: 4.5, established: 2024, tagline: 'Delivered faster.' },
];

export const featuredBrands = brands.slice(0, 12);
