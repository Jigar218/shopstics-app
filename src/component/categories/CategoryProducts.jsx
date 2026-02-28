import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectFilteredProducts } from "../../selectors/GlobalSelector";
import { useEffect, useState } from "react";
import { fetchProduct } from "../../feature/order/fetchOrder";
import Loader from "../Loader";
import FilterProduct from "../filter/FilterProduct";
import { FaStar } from "react-icons/fa6";
import Services from "./Services";

const CategoryProducts = () => {
  const { category } = useParams();
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [price, setPrice] = useState([]);
  const [rating, setRating] = useState([]);
  const activeCategories =
    selectedCategory.length > 0 ? selectedCategory : category ? [category] : [];
  const filters = {
    urlCategory: category,
    selectedCategory,
    selectedPrice: price,
    selectedRating: rating,
  };

  const products = useSelector((state) =>
    selectFilteredProducts(state, filters),
  );

  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  const { loading } = useSelector((state) => state.products);

  return (
    <>
      <div className="grid grid-cols-1   md:grid-cols-[20%_80%] lg:grid-cols-[15%_85%] w-full">
        <div className="">
          <FilterProduct
            selectedCategory={activeCategories}
            setSelectedCategory={setSelectedCategory}
            selectedPrice={price}
            setSelectedPrice={setPrice}
            selectedRating={rating}
            setSelectedRating={setRating}
          />
        </div>
        <div className="">
          <div className="min-h-[calc(100vh-160px)] flex justify-center items-center ">
            {loading ? (
              <Loader />
            ) : (
              <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 md:gap-6 gap-2 p-4 md:p-6  ">
                {products.length === 0 ? (
                  <div className="md:absolute md:top-20 md:left-60 w-50  ">
                    <h2 className="text-xl font-semibold text-gray-500/50 md:m-4">
                      No items found....
                    </h2>
                  </div>
                ) : (
                  products.map((item) => (
                    <div
                      key={item.id}
                      className=" rounded-2xl border border-gray-200 hover:shadow-md cursor-pointer "
                    >
                      <Link to={`/product/${item.id}`}>
                        <div className=" bg-gray-200/30  h-50 flex justify-center rounded-2xl ">
                          <img
                            src={item.thumbnail}
                            alt={item.name}
                            className="h-50 "
                          />
                        </div>
                        <p className="px-2 text-sm hover:underline hover:text-blue-800 line-clamp-3">
                          {item.description}
                        </p>

                        <div className="flex mt-2 px-3">
                          <p className="bg-green-500 w-15 text-sm px-2 rounded-full flex justify-center items-center text-white">
                            {item.rating}
                            <FaStar className="ml-1" size={12} />
                          </p>
                        </div>

                        <div className="text-[18px]  px-3 mt-1.5 ">
                          <span className="font-semibold">${item.price}</span>
                          <span className="text-red-500 ml-1.5 ">
                            {" "}
                            -{item.discountPercentage}%
                          </span>
                        </div>

                        <p className=" mb-4 px-3 mt-2 text-black/60 text-sm  bg-gray-200/50 inline-flex mx-3 rounded-full">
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
      </div>

      <Services />
    </>
  );
};

export default CategoryProducts;

// ---------------------------------------------------------------------------------------------
// import { Link, useParams } from "react-router-dom";
// import { Link, useSearchParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { selectFilteredProducts } from "../../selectors/GlobalSelector";
// import { useEffect, useState } from "react";
// import { fetchProduct } from "../../feature/order/fetchOrder";
// import Loader from "../Loader";
// import FilterProduct from "../filter/FilterProduct";
// import { FaStar } from "react-icons/fa6";
// import Services from "./Services";

// const CategoryProducts = () => {
//   // const { category } = useParams();
//   const [searchParams, setSearchParams] = useSearchParams();
//   const urlCategories = searchParams.getAll("category");
//   const dispatch = useDispatch();

//   // const [selectedCategory, setSelectedCategory] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(urlCategories);
//   const [price, setPrice] = useState([]);
//   const [rating, setRating] = useState([]);
//   // const activeCategories =
//   //   selectedCategory.length > 0 ? selectedCategory : category ? [category] : [];
//   const filters = {
//     // urlCategory: category,
//     selectedCategory,
//     selectedPrice: price,
//     selectedRating: rating,
//   };

//   const products = useSelector((state) =>
//     selectFilteredProducts(state, filters),
//   );

//   useEffect(() => {
//     // If user tries to remove last category, restore URL category
//     if (selectedCategory.length === 0) {
//       const urlCats = searchParams.getAll("category");

//       if (urlCats.length > 0) {
//         // eslint-disable-next-line react-hooks/set-state-in-effect
//         setSelectedCategory(urlCats);
//         return;
//       }
//     }

//     const params = new URLSearchParams();

//     selectedCategory.forEach((cat) => {
//       params.append("category", cat);
//     });

//     setSearchParams(params);
//   }, [selectedCategory]);
//   useEffect(() => {
//     dispatch(fetchProduct());
//   }, [dispatch]);

//   const { loading } = useSelector((state) => state.products);

//   return (
//     <>
//       <div className="grid grid-cols-1   md:grid-cols-[20%_80%] lg:grid-cols-[15%_85%] w-full">
//         <div className="">
//           <FilterProduct
//             // selectedCategory={activeCategories}
//             selectedCategory={selectedCategory}
//             setSelectedCategory={setSelectedCategory}
//             selectedPrice={price}
//             setSelectedPrice={setPrice}
//             selectedRating={rating}
//             setSelectedRating={setRating}
//           />
//         </div>
//         <div className="">
//           <div className="min-h-[calc(100vh-160px)] flex justify-center items-center ">
//             {loading ? (
//               <Loader />
//             ) : (
//               <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 md:gap-6 gap-2 p-4 md:p-6  ">
//                 {products.length === 0 ? (
//                   <div className="md:absolute md:top-20 md:left-60 w-50  ">
//                     <h2 className="text-xl font-semibold text-gray-500/50 md:m-4">
//                       No items found....
//                     </h2>
//                   </div>
//                 ) : (
//                   products.map((item) => (
//                     <div
//                       key={item.id}
//                       className=" rounded-2xl border border-gray-200 hover:shadow-md cursor-pointer "
//                     >
//                       <Link to={`/product/${item.id}`}>
//                         <div className=" bg-gray-200/30  h-50 flex justify-center rounded-2xl ">
//                           <img
//                             src={item.thumbnail}
//                             alt={item.name}
//                             className="h-50 "
//                           />
//                         </div>
//                         <p className="px-2 text-sm hover:underline hover:text-blue-800 line-clamp-3">
//                           {item.description}
//                         </p>

//                         <div className="flex mt-2 px-3">
//                           <p className="bg-green-500 w-15 text-sm px-2 rounded-full flex justify-center items-center text-white">
//                             {item.rating}
//                             <FaStar className="ml-1" size={12} />
//                           </p>
//                         </div>

//                         <div className="text-[18px]  px-3 mt-1.5 ">
//                           <span className="font-semibold">${item.price}</span>
//                           <span className="text-red-500 ml-1.5 ">
//                             {" "}
//                             -{item.discountPercentage}%
//                           </span>
//                         </div>

//                         <p className=" mb-4 px-3 mt-2 text-black/60 text-sm  bg-gray-200/50 inline-flex mx-3 rounded-full">
//                           Free Delivery
//                         </p>
//                       </Link>
//                     </div>
//                   ))
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <Services />
//     </>
//   );
// };

// export default CategoryProducts;

// ---------------------------------------------------------------

// import { Link, useParams } from "react-router-dom";
// import { Link, useSearchParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { selectFilteredProducts } from "../../selectors/GlobalSelector";
// import { useEffect, useState } from "react";
// import { fetchProduct } from "../../feature/order/fetchOrder";
// import Loader from "../Loader";
// import FilterProduct from "../filter/FilterProduct";
// import { FaStar } from "react-icons/fa6";
// import Services from "./Services";

// const CategoryProducts = () => {
//   // const { category } = useParams();
//   const [searchParams, setSearchParams] = useSearchParams();
//   const urlCategories = searchParams.getAll("category");
//   const dispatch = useDispatch();

//   // const [selectedCategory, setSelectedCategory] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(urlCategories);
//   const [price, setPrice] = useState([]);
//   const [rating, setRating] = useState([]);
//   // const activeCategories =
//   //   selectedCategory.length > 0 ? selectedCategory : category ? [category] : [];
//   const filters = {
//     // urlCategory: category,
//     selectedCategory,
//     selectedPrice: price,
//     selectedRating: rating,
//   };

//   const products = useSelector((state) =>
//     selectFilteredProducts(state, filters),
//   );

//   useEffect(() => {
//     // If user tries to remove last category, restore URL category
//     if (selectedCategory.length === 0) {
//       const urlCats = searchParams.getAll("category");

//       if (urlCats.length > 0) {
//         // eslint-disable-next-line react-hooks/set-state-in-effect
//         setSelectedCategory(urlCats);
//         return;
//       }
//     }

//     const params = new URLSearchParams();

//     selectedCategory.forEach((cat) => {
//       params.append("category", cat);
//     });

//     setSearchParams(params);
//   }, [selectedCategory]);
//   useEffect(() => {
//     dispatch(fetchProduct());
//   }, [dispatch]);

//   const { loading } = useSelector((state) => state.products);

//   return (
//     <>
//       <div className="grid grid-cols-1   md:grid-cols-[20%_80%] lg:grid-cols-[15%_85%] w-full">
//         <div className="">
//           <FilterProduct
//             // selectedCategory={activeCategories}
//             selectedCategory={selectedCategory}
//             setSelectedCategory={setSelectedCategory}
//             selectedPrice={price}
//             setSelectedPrice={setPrice}
//             selectedRating={rating}
//             setSelectedRating={setRating}
//           />
//         </div>
//         <div className="">
//           <div className="min-h-[calc(100vh-160px)] flex justify-center items-center ">
//             {loading ? (
//               <Loader />
//             ) : (
//               <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 md:gap-6 gap-2 p-4 md:p-6  ">
//                 {products.length === 0 ? (
//                   <div className="md:absolute md:top-20 md:left-60 w-50  ">
//                     <h2 className="text-xl font-semibold text-gray-500/50 md:m-4">
//                       No items found....
//                     </h2>
//                   </div>
//                 ) : (
//                   products.map((item) => (
//                     <div
//                       key={item.id}
//                       className=" rounded-2xl border border-gray-200 hover:shadow-md cursor-pointer "
//                     >
//                       <Link to={`/product/${item.id}`}>
//                         <div className=" bg-gray-200/30  h-50 flex justify-center rounded-2xl ">
//                           <img
//                             src={item.thumbnail}
//                             alt={item.name}
//                             className="h-50 "
//                           />
//                         </div>
//                         <p className="px-2 text-sm hover:underline hover:text-blue-800 line-clamp-3">
//                           {item.description}
//                         </p>

//                         <div className="flex mt-2 px-3">
//                           <p className="bg-green-500 w-15 text-sm px-2 rounded-full flex justify-center items-center text-white">
//                             {item.rating}
//                             <FaStar className="ml-1" size={12} />
//                           </p>
//                         </div>

//                         <div className="text-[18px]  px-3 mt-1.5 ">
//                           <span className="font-semibold">${item.price}</span>
//                           <span className="text-red-500 ml-1.5 ">
//                             {" "}
//                             -{item.discountPercentage}%
//                           </span>
//                         </div>

//                         <p className=" mb-4 px-3 mt-2 text-black/60 text-sm  bg-gray-200/50 inline-flex mx-3 rounded-full">
//                           Free Delivery
//                         </p>
//                       </Link>
//                     </div>
//                   ))
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       <Services />
//     </>
//   );
// };

// export default CategoryProducts;
