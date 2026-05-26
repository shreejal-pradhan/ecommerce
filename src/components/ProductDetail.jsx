import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaMinus, FaPlus, FaStar } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await fetch(`https://fakestoreapi.com/products/${id}`);

        if (!response.ok) {
          throw new Error(`Failed to fetch product: ${response.status}`);
        }

        const data = await response.json();

        if (!data || !data.id) {
          throw new Error("Product not found");
        }

        setProduct(data);
      } catch (error) {
        console.error(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <main className="mx-auto w-[90%] max-w-5xl pt-32">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="h-96 animate-pulse rounded-lg bg-white" />
          <div className="space-y-4">
            <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
            <div className="h-10 w-full animate-pulse rounded bg-slate-200" />
            <div className="h-24 w-full animate-pulse rounded bg-slate-200" />
            <div className="h-12 w-40 animate-pulse rounded bg-slate-200" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="mx-auto w-[90%] max-w-5xl pt-32 text-center">
        <p className="text-xl font-bold text-red-500">Product not found.</p>
        <button
          className="mt-5 rounded-md bg-slate-950 px-5 py-3 text-sm font-bold text-white"
          onClick={() => navigate("/")}
        >
          Return to shop
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto w-[90%] max-w-5xl pt-28 pb-16">
      <button
        className="mb-8 flex items-center gap-3 text-sm font-bold text-slate-600 transition hover:text-yellow-600"
        onClick={() => navigate("/")}
      >
        <FaArrowLeft /> <span>Return to shop</span>
      </button>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-96 object-contain"
          />
        </div>

        <div className="flex flex-col justify-center rounded-lg bg-white p-6 shadow-sm md:p-8">
          <p className="text-sm font-bold uppercase tracking-wide text-yellow-600">
            {product.category}
          </p>

          <h1 className="mt-3 text-3xl font-black leading-tight text-slate-950">
            {product.title}
          </h1>

          <div className="mt-4 flex w-fit items-center gap-2 rounded-full bg-yellow-50 px-3 py-1 text-sm font-bold text-slate-700">
            <FaStar className="text-yellow-400" />
            <span>{product.rating?.rate ?? "New"}</span>
          </div>

          <p className="mt-5 leading-7 text-slate-600">{product.description}</p>

          <h2 className="mt-6 text-4xl font-black text-slate-950">
            ${product.price}
          </h2>

          <p className="mt-6 text-sm font-bold text-slate-700">Quantity</p>
          <div className="my-3 grid w-36 grid-cols-3 overflow-hidden rounded-md border border-slate-200 bg-slate-50 text-center">
            <button
              className="flex items-center justify-center py-3 text-slate-600 transition hover:bg-slate-100"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              aria-label="Decrease quantity"
            >
              <FaMinus />
            </button>
            <div className="border-x border-slate-200 py-3 font-bold">
              {quantity}
            </div>
            <button
              className="flex items-center justify-center py-3 text-slate-600 transition hover:bg-slate-100"
              onClick={() => setQuantity((current) => current + 1)}
              aria-label="Increase quantity"
            >
              <FaPlus />
            </button>
          </div>

          <div className="mt-4">
            <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-4 text-sm font-bold text-white transition hover:bg-yellow-500 hover:text-slate-950">
              <FaCartShopping /> Add to Cart
            </button>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-4 rounded-lg bg-slate-950 p-6 text-white sm:grid-cols-3 sm:items-center md:p-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-yellow-400">
            Member offer
          </p>
          <h2 className="mt-2 text-2xl font-black">Free shipping over $99</h2>
        </div>
        <p className="leading-7 text-slate-300 sm:col-span-2">
          Add your favorites to the cart and get fast delivery, easy returns,
          and early access to fresh drops.
        </p>
      </section>

      <section className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-yellow-600">
              Complete the look
            </p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">
              You may also like
            </h2>
          </div>

          <button
            className="hidden rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-yellow-500 hover:text-yellow-600 sm:block"
            onClick={() => navigate("/")}
          >
            View all
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {["Fast delivery", "Easy returns", "Secure checkout"].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="font-black text-slate-950">{item}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Shopping support designed to keep every order simple and
                dependable.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
export default ProductDetail;
