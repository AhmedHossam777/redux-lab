import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store";
import { fetchProducts } from "./productSlice";
import { selectProduct } from "../product-details/productDetailsSlice";
import type { Product } from "./productSlice";

export default function ProductList() {
  const dispatch = useDispatch<AppDispatch>();
  const { data: products, status, error } = useSelector(
    (state: RootState) => state.productsReducer
  );
  const selectedId = useSelector(
    (state: RootState) => state.selectedProductReducer.product?.id
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") return <p>Error: {error}</p>;

  return (
    <ul className="flex flex-col gap-2">
      {products.map((p: Product) => (
        <li
          key={p.id}
          onClick={() => dispatch(selectProduct(p))}
          className={`cursor-pointer rounded border p-3 ${
            selectedId === p.id
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 hover:bg-gray-50"
          }`}
        >
          <span className="font-medium">{p.name}</span>
          <span className="ml-2 text-gray-500">${p.price}</span>
        </li>
      ))}
    </ul>
  );
}
