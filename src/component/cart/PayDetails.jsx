import { useState } from "react";

import pay from "../../assets/image.png";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { FaPlus, FaMinus } from "react-icons/fa";
import {
  addressInfo,
  decrementQuantity,
  incrementQuantity,
  cartEmpty,
} from "../../feature/order/cartSlice";
import { toast } from "react-toastify";
import { validateForm } from "../validation/validateFeild";
const PayDetails = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState({});
  const [buyNowQty, setBuyNowQty] = useState(1);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [paymentType, setPaymentType] = useState("cod");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const buyNowProduct = location.state?.product;

  const cart = useSelector((state) => state.cart);

  const productsToShow = buyNowProduct
    ? [{ ...buyNowProduct, quantity: buyNowQty }]
    : cart.cartItems;

  const subtotal = buyNowProduct
    ? buyNowProduct.price * buyNowQty
    : cart.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const defaultShipping = 40;
  const defaultHandling = 10;

  const shipping = buyNowProduct
    ? defaultShipping
    : (cart.shipping ?? defaultShipping);

  const handlingCharge = buyNowProduct
    ? defaultHandling
    : (cart.handlingCharge ?? defaultHandling);

  const total = subtotal + shipping + handlingCharge - discount;
  const [showCoupons, setShowCoupons] = useState(false);

  const availableCoupons = [
    {
      code: "SAVE10",
      description: "Get 10% off on orders above $50",
    },
    {
      code: "FLAT50",
      description: "Flat $50 off on orders above $300",
    },
    {
      code: "SAVE20",
      description: "Get 20% off on orders above $1999",
    },
  ];
  const handleApplyCoupon = (manualCode) => {
    const code = (manualCode || couponCode).trim().toUpperCase();

    if (!code) {
      toast.error("Please enter a coupon code");
      return;
    }
    if (appliedCoupon === code) {
      toast.info(`${code} is already applied`);
      return;
    }
    if (code === "SAVE10") {
      if (subtotal >= 50) {
        const discountAmount = subtotal * 0.1;
        setDiscount(discountAmount);
        setAppliedCoupon(code);
        toast.success("10% discount applied!");
      } else {
        toast.error("SAVE10 requires minimum order of $50");
        return;
      }
    } else if (code === "FLAT50") {
      if (subtotal >= 300) {
        setDiscount(50);
        setAppliedCoupon(code);
        toast.success("$50 discount applied!");
      } else {
        toast.error("FLAT50 requires minimum order of $300");
        return;
      }
    } else if (code === "SAVE20") {
      if (subtotal >= 1999) {
        const discountAmount = subtotal * 0.2;
        setDiscount(discountAmount);
        setAppliedCoupon(code);
        toast.success("20% discount applied!");
      } else {
        toast.error("SAVE20 requires minimum order of $1999");
        return;
      }
    } else {
      setDiscount(0);
      setAppliedCoupon(null);
      toast.error("Invalid coupon code");
      return;
    }

    setCouponCode(code);
    setShowCoupons(false);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  return (
    <div className="bg-white dark:bg-[#080808] sm:px-8 px-4 py-6 text-black dark:text-white transition-colors duration-300">
      <div className="max-w-7xl max-md:max-w-xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 lg:gap-x-12">
          <div className="lg:col-span-2">
            <form>
              <div>
                <h2 className="text-xl text-slate-900 dark:text-white font-semibold mb-6">
                  Delivery Details
                </h2>
                <div className="grid lg:grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <label className="text-sm text-slate-900  dark:text-gray-300 font-medium block mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Enter First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="px-4 py-2.5 
                          bg-white dark:bg-[#18181C] 
                          border border-gray-400 dark:border-white/10 
                          text-slate-900 dark:text-white 
                          w-full text-sm rounded-md 
                          focus:outline-blue-600 dark:focus:outline-none"
                      required
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm text-slate-900  dark:text-gray-300 font-medium block mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Enter Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="px-4 py-2.5 
                          bg-white dark:bg-[#18181C] 
                          border border-gray-400 dark:border-white/10 
                          text-slate-900 dark:text-white 
                          w-full text-sm rounded-md 
                          focus:outline-blue-600 dark:focus:outline-none"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm text-slate-900  dark:text-gray-300 font-medium block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Email"
                      value={formData.email}
                      onChange={handleChange}
                      className="px-4 py-2.5 
                          bg-white dark:bg-[#18181C] 
                          border border-gray-400 dark:border-white/10 
                          text-slate-900 dark:text-white 
                          w-full text-sm rounded-md 
                          focus:outline-blue-600 dark:focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm text-slate-900  dark:text-gray-300 font-medium block mb-2">
                      Phone No.
                    </label>
                    <input
                      type="text"
                      name="phone"
                      placeholder="Enter Phone No."
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength="10"
                      className="px-4 py-2.5 
                          bg-white dark:bg-[#18181C] 
                          border border-gray-400 dark:border-white/10 
                          text-slate-900 dark:text-white 
                          w-full text-sm rounded-md 
                          focus:outline-blue-600 dark:focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm text-slate-900  dark:text-gray-300 font-medium block mb-2">
                      Address Line
                    </label>
                    <input
                      type="text"
                      name="address"
                      placeholder="Enter Address Line"
                      value={formData.address}
                      onChange={handleChange}
                      className="px-4 py-2.5 
                          bg-white dark:bg-[#18181C] 
                          border border-gray-400 dark:border-white/10 
                          text-slate-900 dark:text-white 
                          w-full text-sm rounded-md 
                          focus:outline-blue-600 dark:focus:outline-none"
                    />
                    {errors.address && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm text-slate-900  dark:text-gray-300 font-medium block mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      placeholder="Enter City"
                      value={formData.city}
                      onChange={handleChange}
                      className="px-4 py-2.5 
                          bg-white dark:bg-[#18181C] 
                          border border-gray-400 dark:border-white/10 
                          text-slate-900 dark:text-white 
                          w-full text-sm rounded-md 
                          focus:outline-blue-600 dark:focus:outline-none"
                    />
                    {errors.city && (
                      <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm text-slate-900  dark:text-gray-300 font-medium block mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      placeholder="Enter State"
                      value={formData.state}
                      onChange={handleChange}
                      className="px-4 py-2.5 
                          bg-white dark:bg-[#18181C] 
                          border border-gray-400 dark:border-white/10 
                          text-slate-900 dark:text-white 
                          w-full text-sm rounded-md 
                          focus:outline-blue-600 dark:focus:outline-none"
                    />
                    {errors.state && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.state}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-sm text-slate-900  dark:text-gray-300 font-medium block mb-2">
                      Zip Code
                    </label>
                    <input
                      type="text"
                      name="zip"
                      placeholder="Enter Zip Code"
                      value={formData.zip}
                      onChange={handleChange}
                      maxLength="6"
                      className="px-4 py-2.5 
                          bg-white dark:bg-[#18181C] 
                          border border-gray-400 dark:border-white/10 
                          text-slate-900 dark:text-white 
                          w-full text-sm rounded-md 
                          focus:outline-blue-600 dark:focus:outline-none"
                    />
                    {errors.zip && (
                      <p className="text-red-500 text-xs mt-1">{errors.zip}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h2 className="text-xl text-slate-900 dark:text-white font-semibold mb-6">
                  Payment
                </h2>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div
                    className="bg-gray-100 dark:bg-[#080808] 
p-4 rounded-md 
border border-gray-300 dark:border-white/10 
max-w-sm"
                  >
                    <div>
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="method"
                          className="w-5 h-5 cursor-pointer accent-blue-500"
                          id="card"
                          value="card"
                          checked={paymentType === "card"}
                          onChange={(e) => setPaymentType(e.target.value)}
                        />
                        <label className="ml-4 flex gap-2 cursor-pointer">
                          <img
                            src="https://readymadeui.com/images/visa.webp"
                            alt="Visa"
                            className="w-12"
                          />
                          <img
                            src="https://readymadeui.com/images/american-express.webp"
                            className="w-12"
                            alt="American Express"
                          />
                          <img
                            src="https://readymadeui.com/images/master.webp"
                            className="w-12"
                            alt="Mastercard"
                          />
                        </label>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-slate-500  dark:text-gray-400 font-medium">
                      Pay with your debit or credit card
                    </p>
                  </div>
                  <div className="bg-gray-100 dark:bg-[#080808] p-4 rounded-md border border-gray-300 dark:border-white/10 max-w-sm">
                    <div>
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="method"
                          value="cod"
                          className="w-5 h-5 cursor-pointer accent-blue-500"
                          checked={paymentType === "cod"}
                          onChange={(e) => setPaymentType(e.target.value)}
                        />
                        <label className="ml-4 flex gap-2 cursor-pointer ">
                          <img
                            src={pay}
                            alt="Cash on Delivery"
                            className="w-10"
                          />
                        </label>
                      </div>
                    </div>
                    <p className="mt-4 text-sm text-slate-500 dark:text-gray-400 font-medium">
                      Cash on Delivery / Pay on Delivery
                    </p>
                  </div>
                </div>
                {paymentType === "card" && (
                  <div className="grid lg:grid-cols-2 gap-y-6 gap-x-4 mt-4  p-4 ">
                    <div>
                      <label className="text-sm text-slate-900 font-medium block mb-2 dark:text-white">
                        Cardholder's Name
                      </label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        placeholder="Enter Cardholder's Name"
                        className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600 dark:bg-[#18181C] dark:border-white/10 dark:text-white"
                      />
                      {errors.cardName && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.cardName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm text-slate-900 font-medium block mb-2 dark:text-white">
                        Card Number
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        maxLength="16"
                        placeholder="Enter Card Number"
                        className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600 dark:bg-[#18181C] dark:border-white/10 dark:text-white"
                      />
                      {errors.cardNumber && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.cardNumber}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm text-slate-900 font-medium block mb-2 dark:text-white">
                        Expiry
                      </label>
                      <input
                        type="date"
                        name="expiry"
                        value={formData.expiry}
                        onChange={handleChange}
                        placeholder="Enter EXP."
                        min={new Date().toISOString().split("T")[0]}
                        className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600 dark:bg-[#18181C] dark:border-white/10 dark:text-white"
                      />
                      {errors.expiry && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.expiry}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm text-slate-900 font-medium block mb-2 dark:text-white">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleChange}
                        maxLength="3"
                        placeholder="Enter CVV"
                        className="px-4 py-2.5 bg-white border border-gray-400 text-slate-900 w-full text-sm rounded-md focus:outline-blue-600 dark:bg-[#18181C] dark:border-white/10 dark:text-white"
                      />
                      {errors.cvv && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.cvv}
                        </p>
                      )}
                    </div>
                  </div>
                )}
                <div className="flex gap-4 max-lg:flex-col mt-8 mb-5">
                  <button
                    type="button"
                    onClick={() => navigate("/products")}
                    className="rounded-md px-4 py-2.5 w-full text-sm font-medium tracking-wide bg-gray-200 hover:bg-gray-300 border border-gray-300 text-slate-900 
                    max-lg:order-1 cursor-pointer dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 dark:text-white"
                  >
                    Continue Shopping
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!productsToShow || productsToShow.length === 0) {
                        toast.error("Your cart is empty!");
                        return;
                      }

                      if (subtotal <= 0) {
                        toast.error("Cannot place order!");
                        return;
                      }
                      const isValid = await validateForm(
                        formData,
                        paymentType,
                        setErrors,
                      );
                      if (!isValid) return;

                      const orderId = "ORD-" + Date.now();

                      dispatch(addressInfo(formData));

                      const orderData = {
                        orderId,
                        products: productsToShow,
                        subtotal,
                        total,
                        shipping,
                        handlingCharge,
                        address: formData,
                        discount,
                      };

                      if (!buyNowProduct) {
                        dispatch(cartEmpty());
                      }

                      toast.success("Order Placed Successfully!");

                      navigate("/orderplaced", {
                        state: orderData,
                      });
                    }}
                    // onClick={() => {
                    //   const orderId = "ORD-" + Date.now();
                    //   dispatch(addressInfo(formData));
                    //   const orderData = {
                    //     orderId,
                    //     products: productsToShow,
                    //     subtotal,
                    //     total,
                    //     shipping,
                    //     handlingCharge,
                    //     address: formData,
                    //     discount,
                    //   };
                    //   if (!buyNowProduct) {
                    //     dispatch(cartEmpty());
                    //   }

                    //   toast.success("Order Placed Successfully!");
                    //   navigate("/orderplaced", {
                    //     state: orderData,
                    //   });
                    // }}
                    // className="rounded-md px-4 py-2.5 w-full text-sm font-medium tracking-wide bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                    className={`rounded-md px-4 py-2.5 w-full text-sm font-medium tracking-wide 
    ${
      !productsToShow || productsToShow.length === 0
        ? "bg-gray-400 cursor-not-allowed dark:bg-gray-700"
        : "bg-blue-600 hover:bg-blue-700 text-white"
    }
  `}
                  >
                    Place Order
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="relative border h-auto p-3 border-gray-300 dark:border-white/10">
            <div className="mb-6">
              <p className="text-lg font-medium mb-3 text-black dark:text-white">
                Apply Coupon
              </p>

              {/* Coupon Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 px-3 py-2 
                                    border border-gray-300 dark:border-white/10 
                                    bg-white dark:bg-[#18181C] 
                                    text-black dark:text-white 
                                    rounded-md text-sm 
                                    focus:outline-blue-600 dark:focus:outline-indigo-500"
                />

                <button
                  type="button"
                  onClick={() => handleApplyCoupon()}
                  className="px-4 py-2 bg-black text-white text-sm rounded-md hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600"
                >
                  Apply
                </button>
              </div>

              {appliedCoupon && (
                <p className="text-green-600 text-sm mt-2 dark:text-green-400">
                  Coupon "{appliedCoupon}" applied successfully
                </p>
              )}

              {/* Toggle Button */}
              <div className="mt-1">
                <button
                  type="button"
                  onClick={() => setShowCoupons((prev) => !prev)}
                  className="text-blue-600 text-sm font-medium hover:underline dark:text-blue-400"
                >
                  {showCoupons ? "Hide Coupons" : "View Available Coupons"}
                </button>
              </div>

              {/* Coupon List */}
              {showCoupons && (
                <div className="mt-4 space-y-3">
                  {availableCoupons.map((coupon) => (
                    <div
                      key={coupon.code}
                      className="border border-dashed border-gray-400 rounded-md p-3 flex justify-between items-center bg-gray-50 dark:bg-[#080808]"
                    >
                      <div>
                        <p className="font-semibold text-sm">{coupon.code}</p>
                        <p className="text-xs text-gray-500">
                          {coupon.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApplyCoupon(coupon.code)}
                        className="text-sm px-3 py-1 bg-black text-white rounded hover:bg-gray-800"
                      >
                        Apply
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="mb-6 space-y-2">
              <p className="text-lg font-medium">Order Items</p>
              {productsToShow.map((item) => (
                <div
                  key={item.id}
                  className=" p-4 rounded-md flex gap-4 dark:bg-[#080808] border border-gray-500 dark:border-white/10"
                >
                  <img
                    src={item.thumbnail || item.images?.[0]}
                    alt={item.title}
                    className="w-20 h-20 object-contain"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold dark:text-white">
                      {item.title}
                    </h3>
                    <p className="font-medium mt-1 ">${item.price}</p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => {
                          if (buyNowProduct) {
                            setBuyNowQty((prev) => Math.max(1, prev - 1));
                          } else {
                            dispatch(decrementQuantity(item.id));
                          }
                        }}
                        disabled={item.quantity === 1}
                        className={`flex items-center justify-center w-5 h-5 rounded-full
                ${
                  item.quantity === 1
                    ? "text-gray-500 bg-gray-300 cursor-not-allowed dark:bg-gray-700 dark:text-gray-400"
                    : "bg-gray-300 cursor-pointer dark:bg-gray-700 dark:text-white"
                }
              `}
                      >
                        <FaMinus size={12} />
                      </button>

                      <span className="font-semibold">{item.quantity}</span>

                      <button
                        onClick={() => {
                          if (item.quantity >= item.stock) return;

                          if (buyNowProduct) {
                            setBuyNowQty((prev) =>
                              prev < item.stock ? prev + 1 : prev,
                            );
                          } else {
                            dispatch(incrementQuantity(item.id));
                          }
                        }}
                        disabled={item.quantity >= item.stock}
                        className={`flex items-center justify-center w-5 h-5 rounded-full
                ${
                  item.quantity >= item.stock
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-700 dark:text-gray-400"
                    : "bg-slate-800 text-white dark:bg-slate-700 dark:text-white cursor-pointer"
                }
              `}
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-xl text-slate-900 font-semibold mb-6 dark:text-white ">
              Order Summary
            </h2>
            <ul className="text-slate-500 font-medium space-y-4">
              <li className="flex flex-wrap gap-4 text-sm dark:text-gray-400">
                Subtotal{" "}
                <span className="ml-auto font-semibold text-slate-900 dark:text-white ">
                  ${subtotal.toFixed(2)}
                </span>
              </li>

              <li className="flex flex-wrap gap-4 text-sm dark:text-gray-400">
                Discount
                <span className="ml-auto font-semibold text-green-600 dark:text-green-500">
                  -${discount.toFixed(2)}
                </span>
              </li>
              <li className="flex flex-wrap gap-4 text-sm dark:text-gray-400">
                Shipping{" "}
                <span className="ml-auto font-semibold text-slate-900 dark:text-white">
                  ${shipping}
                </span>
              </li>
              <li className="flex flex-wrap gap-4 text-sm dark:text-gray-400">
                Platform Fee
                <span className="ml-auto font-semibold text-slate-900 dark:text-white">
                  ${handlingCharge}
                </span>
              </li>
              <hr className="border-slate-300" />
              <li className="flex flex-wrap gap-4 text-[15px] font-semibold text-slate-900 dark:text-white">
                Total <span className="ml-auto">${total.toFixed(2)}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayDetails;
