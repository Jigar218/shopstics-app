import { useSelector } from "react-redux";
import { selectFeaturedProducts } from "../../selectors/GlobalSelector";
import { useRef } from "react";
import { FaStar } from "react-icons/fa6";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const FeaturesProduct = () => {
  const products = useSelector(selectFeaturedProducts);
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 300;

    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full relative group ">
      <h2 className="text-2xl font-semibold mb-4 mt-10 px-4 md:px-10 text-gray-900 dark:text-white">
        Featured Products
      </h2>

      <button
        onClick={() => scroll("left")}
        className="hidden group-hover:flex absolute left-0 top-1/2 -translate-y-1/2 z-10
bg-white dark:bg-[#1f1f23] text-gray-800 dark:text-white shadow-md dark:shadow-black/40
w-10 h-15 items-center justify-center transition"
      >
        <FaChevronLeft />
      </button>

      <button
        onClick={() => scroll("right")}
        className="hidden group-hover:flex absolute right-0 top-1/2 -translate-y-1/2 z-10
        bg-white dark:bg-[#1f1f23] text-gray-800 dark:text-white  shadow-md dark:shadow-black/40  w-10 h-15   items-center justify-center transition"
      >
        <FaChevronRight />
      </button>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-3 no-scrollbar mt-5  px-6"
      >
        {products.map((item) => (
          <div
            key={item.id}
            className="min-w-54 max-w-60 bg-white dark:bg-[#080808] rounded-xl shadow-md dark:shadow-black/50  transition duration-300"
          >
            <Link to={`/product/${item.id}`}>
              <div className="bg-gray-200/60 dark:bg-[#18181C] rounded-xl">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-55  w-full object-contain hover:scale-110"
                />
              </div>

              <p className="mt-2 line-clamp-2 text-blue-800 dark:text-gray-300 hover:text-blue-600 dark:hover:text-white transition cursor-pointer px-3">
                {item.description}
              </p>
              <div className="flex mt-2 px-3">
                <p className="bg-green-500 w-15 text-sm px-2 rounded-full flex justify-center items-center text-white">
                  {item.rating}
                  <FaStar className="ml-1" size={12} />
                </p>
              </div>

              <div className="text-[18px] px-3 mt-1.5 mb-3 pb-2 text-gray-900 dark:text-white">
                <span className="font-semibold">${item.price}</span>
                <span className="text-red-500 dark:text-red-400 ml-1.5">
                  {" "}
                  -{item.discountPercentage}%
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesProduct;
