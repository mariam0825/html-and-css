import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useGetProductsQuery } from "../services/productApi";
import ProductCard from "../components/ProductCard";

const REVIEWS = [
  {
    name: "Sarah M.",
    text: "I'm blown away by the quality and style of the products I received from Shop.co. Every item exceeded my expectations.",
  },
  {
    name: "Alex K.",
    text: "Finding items that align with my personal style used to be a challenge until I discovered Shop.co. Great selection and fast delivery!",
  },
  {
    name: "James L.",
    text: "As someone who's always on the lookout for great pieces, I'm thrilled to have stumbled upon Shop.co. The cart and checkout flow are super smooth.",
  },
];

const DRESS_STYLES = [
  { label: "Casual", span: "md:col-span-1", category: "beauty" },
  { label: "Formal", span: "md:col-span-2", category: "fragrances" },
  { label: "Party", span: "md:col-span-2", category: "furniture" },
  { label: "Gym", span: "md:col-span-1", category: "groceries" },
];

function Home() {
  const { data, isLoading, isError } = useGetProductsQuery();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showAllNew, setShowAllNew] = useState(false);
  const [showAllTop, setShowAllTop] = useState(false);

  const searchQuery = (searchParams.get("search") || "").trim();

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 text-center">
        <p className="text-lg text-black/60">Loading products...</p>
      </div>
    );
  }

  if (isError || !data?.products) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20 text-center">
        <p className="text-lg text-[#FF3333]">
          Something went wrong! Please try again later.
        </p>
      </div>
    );
  }

  const products = data.products;

  // Live search results view
  if (searchQuery) {
    const filtered = products.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <h1 className="text-2xl sm:text-3xl font-black uppercase">
            Results for &ldquo;{searchQuery}&rdquo; ({filtered.length})
          </h1>
          <button
            onClick={() => setSearchParams({})}
            className="border border-black/15 rounded-full px-5 py-2 text-sm font-medium hover:bg-black hover:text-white transition cursor-pointer"
          >
            Clear Search
          </button>
        </div>

        {filtered.length === 0 ? (
          <p className="text-black/60 py-12 text-center">
            No products matched your search. Try another keyword.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    );
  }

  const newArrivals = showAllNew ? products.slice(0, 12) : products.slice(0, 4);
  const topSellingSorted = [...products].sort((a, b) => b.rating - a.rating);
  const topSelling = showAllTop
    ? topSellingSorted.slice(0, 12)
    : topSellingSorted.slice(0, 4);

  const heroImage = products[0]?.thumbnail;
  const heroSecondary = products[5]?.thumbnail || products[1]?.thumbnail;

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-[#F2F0F1] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-12 lg:pt-16 pb-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-6xl font-black uppercase leading-[1.05] tracking-tight text-black">
              Fashion That Matches Your Style
            </h1>
            <p className="text-sm sm:text-base text-black/60 mt-5 max-w-lg leading-relaxed">
              Browse through our diverse range of meticulously crafted items,
              designed to bring out your individuality and cater to your sense
              of style.
            </p>
            <a
              href="#new-arrivals"
              className="inline-block bg-black text-white text-sm font-medium rounded-full px-12 py-3.5 mt-7 hover:bg-black/85 transition"
            >
              Shop Now
            </a>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-10 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-black">200+</p>
                <p className="text-xs text-black/60">International Brands</p>
              </div>
              <div className="border-l border-black/10 pl-4 sm:pl-6">
                <p className="text-2xl sm:text-3xl font-bold text-black">
                  2,000+
                </p>
                <p className="text-xs text-black/60">High-Quality Products</p>
              </div>
              <div className="border-l border-black/10 pl-4 sm:pl-6">
                <p className="text-2xl sm:text-3xl font-bold text-black">
                  30,000+
                </p>
                <p className="text-xs text-black/60">Happy Customers</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center min-h-[300px] sm:min-h-[380px]">
            {/* Decorative 4-point sparkles */}
            <svg
              className="w-10 h-10 text-black absolute left-4 bottom-12"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>
            <svg
              className="w-16 h-16 text-black absolute right-2 top-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
            </svg>

            <div className="flex items-end justify-center gap-4">
              {heroImage && (
                <img
                  src={heroImage}
                  alt="Featured item"
                  className="w-52 sm:w-64 h-64 sm:h-80 object-contain drop-shadow-xl"
                />
              )}
              {heroSecondary && (
                <img
                  src={heroSecondary}
                  alt="Trending item"
                  className="hidden sm:block w-44 h-56 object-contain drop-shadow-lg -ml-8 mb-4"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Black Brand Strip */}
      <section id="brands" className="bg-black py-7">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-around gap-6 text-white text-xl sm:text-3xl font-bold tracking-wider">
          <span className="font-serif">VERSACE</span>
          <span className="tracking-widest font-light">ZARA</span>
          <span className="font-serif tracking-widest">GUCCI</span>
          <span className="font-black">PRADA</span>
          <span className="font-light tracking-tight">Calvin Klein</span>
        </div>
      </section>

      {/* 3. New Arrivals */}
      <section
        id="new-arrivals"
        className="max-w-7xl mx-auto px-4 sm:px-8 py-16 border-b border-black/10"
      >
        <h2 className="text-3xl sm:text-5xl font-black uppercase text-center mb-12">
          New Arrivals
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10">
          <button
            onClick={() => setShowAllNew((prev) => !prev)}
            className="border border-black/15 rounded-full px-14 py-3 text-sm font-medium hover:bg-black hover:text-white transition cursor-pointer"
          >
            {showAllNew ? "Show Less" : "View All"}
          </button>
        </div>
      </section>

      {/* 4. Top Selling */}
      <section
        id="top-selling"
        className="max-w-7xl mx-auto px-4 sm:px-8 py-16"
      >
        <h2 className="text-3xl sm:text-5xl font-black uppercase text-center mb-12">
          Top Selling
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topSelling.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10">
          <button
            onClick={() => setShowAllTop((prev) => !prev)}
            className="border border-black/15 rounded-full px-14 py-3 text-sm font-medium hover:bg-black hover:text-white transition cursor-pointer"
          >
            {showAllTop ? "Show Less" : "View All"}
          </button>
        </div>
      </section>

      {/* 5. Browse by Dress Style */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-16">
        <div className="bg-[#F0F0F0] rounded-[40px] px-6 sm:px-16 py-12 sm:py-16">
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-center mb-10 sm:mb-12">
            Browse by Dress Style
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DRESS_STYLES.map((style) => {
              const sample = products.find((p) => p.category === style.category);
              return (
                <Link
                  key={style.label}
                  to={`/?search=${encodeURIComponent(style.category)}`}
                  className={`${style.span} relative bg-white rounded-3xl h-56 sm:h-64 p-7 overflow-hidden group hover:shadow-md transition`}
                >
                  <h3 className="text-2xl sm:text-3xl font-bold text-black relative z-10">
                    {style.label}
                  </h3>
                  {sample && (
                    <img
                      src={sample.thumbnail}
                      alt={style.label}
                      className="w-44 h-44 object-contain absolute right-4 bottom-2 group-hover:scale-105 transition duration-300"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Our Happy Customers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-6">
        <h2 className="text-3xl sm:text-5xl font-black uppercase mb-10">
          Our Happy Customers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="border border-black/10 rounded-2xl p-6 bg-white"
            >
              <div className="text-[#FFC633] text-lg">★★★★★</div>
              <div className="flex items-center gap-1.5 mt-3">
                <p className="font-bold text-black">{review.name}</p>
                <span className="w-4 h-4 rounded-full bg-[#01AB31] text-white text-[10px] flex items-center justify-center">
                  ✓
                </span>
              </div>
              <p className="text-sm text-black/60 mt-2 leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;