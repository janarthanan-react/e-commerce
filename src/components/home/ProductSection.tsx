import React from 'react';
import { Product } from '@/types';
import ProductGrid from '@/components/products/ProductGrid';
import SectionHeading from '@/components/ui/SectionHeading';
import { useIsMobile } from '@/hooks';

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  link?: string;
  icon?: React.ReactNode;
}

const MOBILE_HIDDEN_PRODUCT_NAMES = new Set(['Realme 100W Fast Charger']);

export const ProductSection: React.FC<ProductSectionProps> = ({ title, subtitle, products, link, icon }) => {
  const isMobile = useIsMobile();

  const visibleProducts = React.useMemo(() => {
    if (!isMobile) return products;

    const productToRemove = products.find((product) => MOBILE_HIDDEN_PRODUCT_NAMES.has(product.name));
    if (productToRemove) {
      return products.filter((product) => product.id !== productToRemove.id);
    }

    return products.slice(1);
  }, [isMobile, products]);

  return (
    <section className="container-x section">
      <SectionHeading title={title} subtitle={subtitle} link={link} icon={icon} />
      <ProductGrid products={visibleProducts} columns={4} mobileColumns={2} />
    </section>
  );
};

export default ProductSection;
