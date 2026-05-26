import { useState, useEffect } from "react";
import Card from "../components/Card";

const HeroPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error("No products found");
        }

        setProducts(data);
      } catch (error) {
        console.error(error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="mx-auto w-[90%] max-w-7xl pt-28 pb-16">
      <section className="mx-auto max-w-2xl py-12 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
          Fresh collection
        </p>
        <h1 className="mt-3 text-4xl font-black text-slate-950 sm:text-5xl">
          Step Into Style
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-500 sm:text-lg">
          Discover premium picks with clean design, everyday comfort, and
          standout details.
        </p>
      </section>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-96 animate-pulse rounded-lg border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <Card products={products} />
        </div>
      )}
    </main>
  );
};

export default HeroPage;
