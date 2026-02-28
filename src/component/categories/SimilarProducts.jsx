import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { selectProductsByCategory } from "../../selectors/GlobalSelector";

const SimilarProducts = ({ category, currentProductId }) => {
  const similarProducts = useSelector(selectProductsByCategory(category));

  const filteredProducts = similarProducts.filter(
    (product) => product.id !== currentProductId,
  );

  if (!filteredProducts.length) return null;

  return (
    <div className="mt-10 px-4 md:px-8 mb-5">
      <h2 className="text-xl md:text-2xl font-semibold mb-4 text-black dark:text-white">
        Explore more like this
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-4    ">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="
                        rounded-xl
                        border border-gray-200 dark:border-white/10
                        bg-white dark:bg-[#080808]
                        hover:shadow-md dark:hover:border-indigo-400

                        dark:hover:shadow-[0_0_18px_rgba(255,255,255,0.05)]
                        transition duration-300 pb-2
                        "
          >
            <Link
              to={`/product/${product.id}`}
              className="block transition-transform duration-300 "
            >
              <div
                className="h-50 flex items-center justify-center bg-gray-200/30 dark:bg-[#18181C]
rounded-t-xl  "
              >
                <img
                  src={product.images?.[0] ?? product.thumbnail}
                  alt={product.title}
                  className="h-full object-contain"
                />
              </div>

              <h3
                className="text-sm font-medium mt-2 line-clamp-1 px-2 text-black dark:text-gray-200
hover:text-blue-700 dark:hover:text-blue-400
transition"
              >
                {product.description}
              </h3>

              <div className="text-sm md:text-[18px] pb-0.5  px-3 mt-1 text-black dark:text-white ">
                <span className="font-semibold ">${product.price}</span>
                <span className="text-red-500 ml-1.5 ">
                  {" "}
                  -{product.discountPercentage}%
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SimilarProducts;
