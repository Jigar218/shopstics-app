import { useSelector, useDispatch } from "react-redux";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from "../../feature/order/cartSlice";
import { FaPlus, FaMinus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import EmptyCart from "./EmptyCart";

const AddCart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems, subtotal, shipping, handlingCharge, total } = useSelector(
    (state) => state.cart,
  );

  if (cartItems.length === 0) return <EmptyCart />;

  return (
    <div className="max-w-5xl mx-auto p-4 dark:bg-[#080808]">
      <h1 className="text-xl font-semibold text-slate-900 dark:text-white">
        Shopping Cart
      </h1>
      <div className="grid lg:grid-cols-3 lg:gap-x-8 gap-x-6 gap-y-8 mt-6">
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 bg-white dark:bg-[#18181C]/80 px-4 py-6 rounded-md shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex gap-6 sm:gap-4 max-sm:flex-col">
                <div className="w-24 h-24 max-sm:w-24 max-sm:h-24 shrink-0">
                  <img
                    src={item.thumbnail || item.images?.[0]}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    ${item.price}
                  </h3>
                </div>
              </div>

              <div className="ml-auto flex flex-col justify-between">
                <div className="flex items-start gap-4 justify-end mt-2 ">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4.5 h-4.5 cursor-pointer fill-slate-400 hover:fill-red-600 inline-block"
                    viewBox="0 0 24 24"
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      toast.success("Item removed from cart");
                    }}
                  >
                    <path
                      d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"
                      data-original="#000000"
                    ></path>
                    <path
                      d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"
                      data-original="#000000"
                    ></path>
                  </svg>
                </div>
                <div className="flex items-center gap-3 mt-auto">
                  <button
                    onClick={() => dispatch(decrementQuantity(item.id))}
                    className={`flex items-center justify-center w-5 h-5 rounded-full
                                ${
                                  item.quantity === 1
                                    ? "text-gray-500 bg-gray-300  cursor-not-allowed dark:bg-gray-700"
                                    : "bg-gray-300 cursor-pointer dark:bg-gray-700"
                                }
                              `}
                  >
                    <FaMinus size={12} />
                  </button>
                  <span className="font-semibold text-base leading-4.5 dark:text-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => {
                      if (item.quantity < item.stock) {
                        dispatch(incrementQuantity(item.id));
                      }
                    }}
                    disabled={item.quantity >= item.stock}
                    className="flex items-center justify-center w-5 h-5 bg-slate-800 text-white rounded-full dark:bg-gray-700"
                  >
                    <FaPlus size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-md px-4 py-6 h-max shadow-sm border border-gray-200 dark:bg-[#18181C]/80 dark:border-gray-700">
          <ul className="text-slate-500 font-medium space-y-4">
            <li className="flex flex-wrap gap-4 text-sm">
              Subtotal{" "}
              <span className="ml-auto font-semibold text-slate-900 dark:text-white">
                ${subtotal.toFixed(2)}
              </span>
            </li>
            <li className="flex flex-wrap gap-4 text-sm">
              Delivery
              <span className="ml-auto font-semibold text-slate-900 dark:text-white">
                ${shipping}
              </span>
            </li>
            <li className="flex flex-wrap gap-4 text-sm">
              Platform Fee
              <span className="ml-auto font-semibold text-slate-900 dark:text-white">
                ${handlingCharge}
              </span>
            </li>
            <hr className="border-slate-300 dark:border-gray-700" />
            <li className="flex flex-wrap gap-4 text-sm font-semibold text-slate-900 dark:text-white">
              Total <span className="ml-auto">${total.toFixed(2)}</span>
            </li>
          </ul>

          <div className="mt-8 space-y-4">
            <button
              onClick={() => navigate("/checkout")}
              className="text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-slate-800 hover:bg-slate-900 text-white rounded-md cursor-pointer dark:bg-gray-700 dark:hover:bg-gray-800"
            >
              Checkout
            </button>
            <button
              onClick={() => navigate("/products")}
              className="text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-slate-50 hover:bg-slate-100 text-slate-900 border border-gray-300 rounded-md cursor-pointer dark:text-white dark:bg-gray-700 dark:hover:bg-gray-800 dark:border-gray-600"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCart;
