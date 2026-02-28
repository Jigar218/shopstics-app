import { useState } from "react";
import Loader from "../../component/Loader";
import { BsCart2 } from "react-icons/bs";
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
import profile from "../../assets/pic.png";
import { FaRegThumbsUp } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";

import { Link, useNavigate, useParams } from "react-router-dom";
import { selectProductById } from "../../selectors/GlobalSelector";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProduct } from "../../feature/order/fetchOrder";
import SimilarProducts from "./SimilarProducts";

import { addToCart } from "../../feature/order/cartSlice";
import { toast } from "react-toastify";
import { wishlistCheck } from "../../feature/order/wishlistSlice";

const SingleProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: products, loading } = useSelector((state) => state.products);
  const Data = useSelector(selectProductById(id));
  const [selectedImage, setSelectedImage] = useState(null);
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const inCart = cartItems.some((item) => item.id === Data?.id);
  const thumbnail = selectedImage || Data?.images?.[0];
  const totalReviews = Data?.reviews?.length ?? 0;

  const ratingCounts = [5, 4, 3, 2, 1].map((star) => {
    const count =
      Data?.reviews?.filter((review) => Math.round(review.rating) === star)
        .length || 0;

    return {
      star,
      count,
      percentage: totalReviews ? (count / totalReviews) * 100 : 0,
    };
  });

  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  const inWishlist = wishlistItems.some((item) => item.id === Data?.id);
  useEffect(() => {
    if (!products || products.length === 0) {
      dispatch(fetchProduct());
    }
  }, [dispatch, products]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  if (!Data)
    return (
      <p className="text-center mt-10 text-red-600">No Product Details found</p>
    );
  return (
    Data && (
      <div className="bg-white dark:bg-[#080808] text-black dark:text-white">
        <div className="p-2 ">
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            <Link to="/">
              <span className="hover:underline hover:text-blue-700 dark:hover:text-blue-400">
                Home
              </span>
            </Link>
            /
            <Link to="/products">
              <span className="hover:underline hover:text-blue-700 dark:hover:text-blue-400">
                {" "}
                Products
              </span>{" "}
              /
            </Link>
            <Link to={`/products?category=${Data.category}`}>
              <span className="hover:underline hover:text-blue-700 dark:hover:text-blue-400 capitalize">
                {" "}
                {Data.category} /
              </span>
            </Link>
            <span className="text-indigo-500 hover:underline dark:text-indigo-400  dark:hover:text-blue-400">
              {" "}
              {Data.title}
            </span>
          </p>
        </div>
        <div className="max-w-7xl w-full px-2 md:px-6 mx-auto ">
          <div className="flex flex-col md:flex-row gap-1  mt-4 px-2 md:px-1 justify-between ">
            <div className="flex ">
              <div className="flex flex-col gap-3">
                {Data?.images?.map((image, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className="
                                  border 
                                  border-gray-300 dark:border-white/10
                                  bg-white dark:bg-[#18181C]
                                  max-w-20 
                                  rounded-lg 
                                  overflow-hidden 
                                  cursor-pointer 
                                  hover:scale-105 
                                  transition
                                  "
                  >
                    <img src={image} alt={`Thumbnail ${index + 1}`} />
                  </div>
                ))}
              </div>

              <div className=" relative max-w-120 rounded overflow-hidden">
                <button
                  onClick={() => {
                    dispatch(wishlistCheck(Data));
                    toast.success(
                      inWishlist
                        ? "Removed from wishlist"
                        : "Added to wishlist",
                    );
                  }}
                  className="
absolute top-3 right-3 p-2 rounded-full 
bg-white dark:bg-[#080808]
border border-gray-200 dark:border-white/10
shadow-md hover:scale-110 transition
"
                >
                  {inWishlist ? (
                    <FaHeart className="text-red-500" size={18} />
                  ) : (
                    <FaRegHeart size={18} />
                  )}
                </button>
                <img
                  src={thumbnail}
                  alt="Selected product"
                  className="w-full h-full object-contain  rounded-xl "
                />
              </div>
            </div>

            <div className="text-sm w-full md:w-1/2 ">
              <p className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                {Data.brand}
              </p>
              <h1 className="text-3xl font-bold mt-1 text-black dark:text-white">
                {Data.title}
              </h1>

              <div className="flex items-center gap-0.5 mt-1">
                {Array(5)
                  .fill("")
                  .map((_, i) =>
                    Data.rating > i ? (
                      <svg
                        key={i}
                        width="15"
                        height="14"
                        viewBox="0 0 18 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M8.049.927c.3-.921 1.603-.921 1.902 0l1.294 3.983a1 1 0 0 0 .951.69h4.188c.969 0 1.371 1.24.588 1.81l-3.388 2.46a1 1 0 0 0-.364 1.118l1.295 3.983c.299.921-.756 1.688-1.54 1.118L9.589 13.63a1 1 0 0 0-1.176 0l-3.389 2.46c-.783.57-1.838-.197-1.539-1.118L4.78 10.99a1 1 0 0 0-.363-1.118L1.028 7.41c-.783-.57-.38-1.81.588-1.81h4.188a1 1 0 0 0 .95-.69z"
                          fill="#FFD814"
                        />
                      </svg>
                    ) : (
                      <svg
                        width="14"
                        height="13"
                        viewBox="0 0 18 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M8.04894 0.927049C8.3483 0.00573802 9.6517 0.00574017 9.95106 0.927051L11.2451 4.90983C11.379 5.32185 11.763 5.60081 12.1962 5.60081H16.3839C17.3527 5.60081 17.7554 6.84043 16.9717 7.40983L13.5838 9.87132C13.2333 10.126 13.0866 10.5773 13.2205 10.9894L14.5146 14.9721C14.8139 15.8934 13.7595 16.6596 12.9757 16.0902L9.58778 13.6287C9.2373 13.374 8.7627 13.374 8.41221 13.6287L5.02426 16.0902C4.24054 16.6596 3.18607 15.8934 3.48542 14.9721L4.7795 10.9894C4.91338 10.5773 4.76672 10.126 4.41623 9.87132L1.02827 7.40983C0.244561 6.84043 0.647338 5.60081 1.61606 5.60081H5.8038C6.23703 5.60081 6.62099 5.32185 6.75486 4.90983L8.04894 0.927049Z"
                          fill="#615fff"
                          fillOpacity="0.35"
                        />
                      </svg>
                    ),
                  )}
                <p className="text-sm text-[#FFD814]">{Data.rating}</p>
                <span className="text-gray-400 dark:text-gray-500 text-sm ml-0.5">
                  ({Data?.reviews?.length ?? 0} reviews)
                </span>
              </div>
              <p className="mt-3 text-gray-500/70 dark:text-white text-base ">
                {Data.description}
              </p>

              <div className="mt-6">
                <span className="text-3xl font-bold text-black dark:text-white">
                  ${Data.price}
                </span>

                <span className="ml-3 text-green-600 dark:text-green-400 font-medium">
                  {Data.discountPercentage}% OFF
                </span>
              </div>
              <p className="text-gray-500/70  dark:text-gray-400">
                (inclusive of all taxes)
              </p>
              <p className="mt-2 text-sm text-green-600  dark:text-green-400 font-medium">
                {Data.availabilityStatus} ({Data.stock} left)
              </p>
              <div className="mt-6 space-y-2 text-sm text-gray-600 flex gap-3">
                <div className="  ">
                  <img
                    src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/icon-amazon-delivered._CB562550117_.png"
                    alt="shipping"
                    className="w-8 h-8 mx-auto"
                  />
                  <p className="text-blue-700 dark:text-blue-400  w-20 text-center">
                    {" "}
                    {Data.shippingInformation}
                  </p>
                </div>
                <div className="  ">
                  <img
                    src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/icon-returns._CB562506492_.png"
                    alt="return policy"
                    className="w-8 h-8 mx-auto"
                  />
                  <p className="text-blue-700 w-20 text-center dark:text-blue-400">
                    {" "}
                    {Data.returnPolicy}
                  </p>
                </div>
                <div className=" ">
                  <img
                    src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/Secure-payment._CB650126890_.png"
                    alt="Secure payment"
                    className="w-8 h-8 mx-auto "
                  />

                  <p className="text-blue-700 dark:text-blue-400  w-20 text-center">
                    {" "}
                    {Data.warrantyInformation}
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center mt-6 gap-4 text-base pb-2">
                {inCart ? (
                  <button
                    onClick={() => navigate("/addtocart")}
                    className="w-full flex justify-center rounded-full items-center py-3 cursor-pointer font-medium border dark:hover:bg-green-500/10  border-green-500 text-green-500 hover:bg-green-100 transition"
                  >
                    Go to Cart
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      dispatch(addToCart(Data));
                      toast.success("Product added into cart ");
                    }}
                    className="w-full flex justify-center rounded-full items-center py-3 cursor-pointer font-medium
                     bg-gray-100  text-indigo-500 border border-indigo-500 hover:bg-gray-200 transition
                     dark:bg-[#080808] dark:text-indigo-400 dark:border-indigo-400 dark:hover:bg-white/5"
                  >
                    <BsCart2 className="mr-1" /> Add to Cart
                  </button>
                )}
                <button
                  onClick={() => {
                    navigate("/checkout", { state: { product: Data } });
                  }}
                  className="w-full py-3.5 cursor-pointer rounded-full font-medium bg-indigo-500 text-white hover:bg-indigo-600 transition"
                >
                  Buy now
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8  pt-6 ">
          <p className="text-xl md:text-2xl font-medium px-4 md:px-8 mb-6 text-black dark:text-white">
            Product Ratings & Reviews
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 px-4 md:px-8">
            <div className="space-y-6 flex gap-4">
              <div className=" flex flex-col justify-center items-center  h-30">
                <h2 className="text-4xl font-bold ">
                  {Data.rating.toFixed(1)}
                </h2>

                <div className="flex text-[#FFD814]">
                  {Array(5)
                    .fill("")
                    .map((_, i) => (
                      <span key={i}>
                        {i < Math.round(Data.rating) ? (
                          <FaStar />
                        ) : (
                          <FaRegStar />
                        )}
                      </span>
                    ))}
                </div>

                <p className="text-gray-500 text-sm ">{totalReviews} reviews</p>
              </div>

              <div className="space-y-3 w-full  p-2">
                {ratingCounts.map(({ star, count, percentage }) => (
                  <div key={star} className="flex items-center ">
                    <span className="w-8 text-sm">{star}.0</span>

                    <div className="flex-1 bg-gray-200 h-3 rounded-full overflow-hidden dark:bg-white/10">
                      <div
                        className="bg-purple-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>

                    <span className="w-18 text-sm text-gray-500 text-right dark:text-gray-400">
                      {count} reviews
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8 max-h-150 overflow-y-auto pr-2 mb-3">
              <p className="text-lg font-semibold dark:text-white">
                Our Customer Says
              </p>

              {Data.reviews?.map((review, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12  rounded-full overflow-hidden   ">
                    <img
                      src={profile}
                      alt="profile"
                      className="w-full h-full object-cover scale-130 "
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="font-semibold text-base dark:text-white text-black">
                        {review.reviewerName}
                      </span>

                      <span className="text-xs text-gray-400 dark:text-gray-400">
                        {new Date(review.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="mt-2">
                      <span className="inline-flex items-center text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                        <FaStar className="mr-1 text-white" />
                        {Math.round(review.rating)}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm mt-3 dark:text-white">
                      {review.comment}
                    </p>
                    <p className="text-gray-600 text-sm mt-3 flex items-center dark:text-gray-400 ">
                      <FaRegThumbsUp className="mr-1 text-gray-500" /> Helpful
                      (3)
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <SimilarProducts category={Data.category} currentProductId={Data.id} />
      </div>
    )
  );
};

export default SingleProduct;
