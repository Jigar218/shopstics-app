import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../../feature/order/wishlistSlice";
import { MdDeleteOutline } from "react-icons/md";
import { Link } from "react-router-dom";

const WishListProduct = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  if (wishlistItems.length === 0) {
    return (
      <div className="text-center mt-10 mb-10">
        <h2 className="text-xl text-gray-500 font-semibold dark:text-gray-300">
          Your Wishlist is Empty
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>

      <div className="">
        {wishlistItems.map((item) => (
          <div
            key={item.id}
            className="border border-gray-200 mt-3 p-4 shadow-sm flex gap-4 cursor-pointer dark:border-gray-700 dark:bg-[#18181C]/80"
          >
            <div>
              <Link to={`/product/${item.id}`} className="flex items-center">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-40 object-contain mx-auto"
                />
              </Link>
            </div>
            <div className="flex justify-between w-full ">
              <Link to={`/product/${item.id}`} className="flex items-center">
                <div>
                  <h3 className="mt-4 font-semibold line-clamp-1 w-200 dark:text-white">
                    {item.description}
                  </h3>
                  <div className="mt-6">
                    <span className="text-3xl font-bold text-black dark:text-white">
                      ${item.price}
                    </span>

                    <span className="ml-3 text-green-600 font-medium dark:text-green-400">
                      {item.discountPercentage}% OFF
                    </span>
                  </div>
                </div>
              </Link>
              <div>
                <button
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  className="mt-3  py-2 rounded text-red-500 cursor-pointer dark:text-red-400 dark:hover:text-red-600 transition"
                >
                  <MdDeleteOutline size={22} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishListProduct;
