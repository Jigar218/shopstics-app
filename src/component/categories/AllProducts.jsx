import { Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectFilteredProducts } from "../../selectors/GlobalSelector";
import { useEffect, useState } from "react";
import { fetchProduct } from "../../feature/order/fetchOrder";
import Loader from "../Loader";
import FilterProduct from "../filter/FilterProduct";
import { FaStar } from "react-icons/fa6";
import Services from "./Services";

const AllProducts = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const [price, setPrice] = useState([]);
  const [rating, setRating] = useState([]);
  const selectedCategory = searchParams.getAll("category");
  const setSelectedCategory = (newCategories) => {
    const params = new URLSearchParams(searchParams);

    params.delete("category");

    newCategories.forEach((cat) => {
      params.append("category", cat);
    });

    setSearchParams(params);
  };

  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  const filters = {
    selectedCategory,
    selectedPrice: price,
    selectedRating: rating,
  };

  const products = useSelector((state) =>
    selectFilteredProducts(state, filters),
  );

  const { loading } = useSelector((state) => state.products);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-[20%_80%] lg:grid-cols-[15%_85%] w-full bg-white dark:bg-[#080808]">
        <FilterProduct
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedPrice={price}
          setSelectedPrice={setPrice}
          selectedRating={rating}
          setSelectedRating={setRating}
        />

        <div className="min-h-[calc(100vh-160px)] flex justify-center items-center">
          {loading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-6 gap-2 p-4 md:p-6">
              {products.length === 0 ? (
                <div className="md:absolute md:top-20 md:left-60 w-50  ">
                  <h2 className="text-xl font-semibold text-gray-400 dark:text-gray-500 md:m-4">
                    No items found...
                  </h2>
                </div>
              ) : (
                products.map((item) => (
                  <div
                    key={item.id}
                    className="
rounded-2xl 
border border-gray-200 dark:border-white/10
bg-white dark:bg-[#080808]
hover:shadow-md 
dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]
transition duration-300
cursor-pointer
"
                  >
                    <Link to={`/product/${item.id}`}>
                      <div
                        className="
bg-gray-200/30 
dark:bg-[#18181C]
h-50 
flex justify-center 
rounded-t-2xl
"
                      >
                        <img
                          src={item.thumbnail}
                          alt={item.name}
                          className="h-50"
                        />
                      </div>

                      <p
                        className="
px-2 text-sm  pt-2
text-black dark:text-gray-200
hover:underline 
hover:text-blue-800 dark:hover:text-blue-400
line-clamp-3
"
                      >
                        {item.description}
                      </p>

                      <div className="flex mt-2 px-3">
                        <p className="bg-green-500 dark:bg-green-600 w-15 text-sm px-2 rounded-full flex justify-center items-center text-white">
                          {item.rating}
                          <FaStar className="ml-1" size={12} />
                        </p>
                      </div>

                      <div className="text-[18px] px-3 mt-1.5 text-black dark:text-white">
                        <span className="font-semibold">${item.price}</span>
                        <span className="text-red-500 ml-1.5">
                          -{item.discountPercentage}%
                        </span>
                      </div>

                      <p
                        className="
mb-4 px-3 mt-2  py-1
text-black/60 dark:text-gray-300
text-sm 
bg-gray-200/50 dark:bg-white/5
inline-flex mx-3 rounded-full
"
                      >
                        Free Delivery
                      </p>
                    </Link>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <Services />
    </>
  );
};

export default AllProducts;
