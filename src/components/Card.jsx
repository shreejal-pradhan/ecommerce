import { FaStar } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Card = ({ products = [] }) => {
  const navigate = useNavigate();

  if (products.length === 0) {
    return (
      <p className="col-span-full text-center text-lg font-semibold text-red-500">
        No products found. Please try again later.
      </p>
    );
  }

  return (
    <>
      {products.slice(0, 16).map((product) => (
        <div
          key={product.id}
          className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <button
            type="button"
            className="flex h-56 cursor-pointer items-center justify-center bg-slate-50 p-6"
            onClick={() => navigate(`/product/${product.id}`)}
            aria-label={`View ${product.title}`}
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
            />
          </button>

          <div className="flex grow flex-col p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-yellow-600">
              {product.category}
            </p>

            <h2 className="mt-2 min-h-14 text-base font-bold leading-7 text-slate-900 line-clamp-2">
              {product.title}
            </h2>

            <div className="mt-5 flex items-center justify-between">
              <p className="text-xl font-black text-slate-950">
                ${product.price}
              </p>

              <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 text-sm font-bold text-slate-700">
                <FaStar className="text-yellow-400" />
                <span>{product.rating?.rate ?? "New"}</span>
              </div>
            </div>

            <button className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-yellow-500 hover:text-slate-950">
              <FaCartShopping /> Add to Cart
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default Card;
