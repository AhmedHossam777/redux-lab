import ProductList from "./features/products/ProducList";
import ProductDetails from "./features/product-details/ProductDetails";

function App() {
  return (
    <div className="mx-auto flex max-w-3xl gap-6 p-6">
      <div className="flex-1">
        <h1 className="mb-4 text-2xl font-bold">Products</h1>
        <ProductList />
      </div>
      <div className="w-64">
        <h1 className="mb-4 text-2xl font-bold">Details</h1>
        <ProductDetails />
      </div>
    </div>
  );
}

export default App;
