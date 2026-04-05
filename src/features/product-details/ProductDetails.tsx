import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store";
import { clearSelectedProduct } from "./productDetailsSlice";

export default function ProductDetails() {
  const dispatch = useDispatch();
  const product = useSelector(
    (state: RootState) => state.selectedProductReducer.product
  );

  if (!product) {
    return <p className="text-gray-400">Click a product to see details</p>;
  }

  return (
    <div className="rounded border border-gray-200 p-4">
      <h2 className="mb-2 text-xl font-bold">{product.name}</h2>
      <p className="mb-1">Price: ${product.price}</p>
      <p className="mb-3">
        In cart: {product.isAddedToCart ? "Yes" : "No"}
      </p>
      <button
        onClick={() => dispatch(clearSelectedProduct())}
        className="rounded bg-gray-200 px-3 py-1 hover:bg-gray-300"
      >
        Close
      </button>
    </div>
  );
}
