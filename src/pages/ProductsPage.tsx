import PageHeader from '../components/molecules/PageHeader/PageHeader';
import ProductGrid from '../components/organisms/ProductGrid/ProductGrid';

const ProductsPage: React.FC = () => {
  return (
    <>
      <PageHeader 
        title="Our Collection" 
        subtitle="Explore our selection of premium Sri Lankan products, hand-picked for quality." 
      />
      <ProductGrid />
    </>
  );
};

export default ProductsPage;
