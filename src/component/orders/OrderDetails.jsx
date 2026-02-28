import { useParams } from "react-router-dom";

const OrderDetails = () => {
  const { orderId } = useParams();

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const orderData = orders.find((o) => o.orderId === orderId);

  if (!orderData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-lg font-semibold">Order not found.</h2>
      </div>
    );
  }

  const {
    products,
    subtotal,
    total,
    shipping,
    handlingCharge,
    address,
    createdAt,
    status,
    discount,
  } = orderData;

  const finalSubtotal = subtotal;
  const finalTotal = total;

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4 dark:bg-[#080808]">
      <div className="bg-white dark:bg-[#18181C] rounded-2xl shadow-xl overflow-hidden w-full max-w-xl ">
        <div className="bg-indigo-600 px-6 py-4 dark:bg-[#1e1e1e]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-white ">Order Details</h2>
            <span className="bg-white/20 text-white text-xs font-medium px-2.5 py-1 rounded-full">
              {status}
            </span>
          </div>
          <p className="text-slate-200 text-sm mt-2">
            Thank you for your order!
          </p>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className="text-slate-500 text-sm font-medium dark:text-white">
                Order Number
              </p>
              <p className="text-slate-900 text-sm font-medium mt-2 dark:text-white">
                #{orderId}
              </p>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium dark:text-white">
                Date
              </p>
              <p className="text-slate-900 text-sm font-medium mt-2 dark:text-white/80">
                {new Date(createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium dark:text-white">
                Total
              </p>
              <p className="text-sm font-medium text-indigo-700 mt-2 dark:text-indigo-400">
                ${finalTotal.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-xl p-4 mt-8 dark:bg-[#18181C]">
            <h3 className="text-base font-medium text-slate-900 mb-6 dark:text-white">
              Shipping Information
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-slate-500 text-sm font-medium dark:text-white ">
                  Customer
                </p>
                <p className="text-slate-900 text-sm font-medium mt-2 capitalize dark:text-white/80">
                  {address?.firstName} {address?.lastName}
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm font-medium dark:text-white">
                  Shipping Method
                </p>
                <p className="text-slate-900 text-sm font-medium mt-2 dark:text-white/80">
                  Express Delivery
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm font-medium dark:text-white">
                  Address
                </p>
                <p className="text-slate-900 text-sm font-medium mt-2 dark:text-white/80">
                  {address?.address}, {address?.city}, {address?.state} -{" "}
                  {address?.zip}
                </p>
              </div>

              <div>
                <p className="text-slate-500 text-sm font-medium dark:text-white">
                  Phone
                </p>
                <p className="text-slate-900 text-sm font-medium mt-2 dark:text-white/80">
                  {address?.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="mt-8">
            <h3 className="text-base font-medium text-slate-900 mb-6 dark:text-white">
              Order Items
            </h3>

            <div className="space-y-6 mt-4">
              {products.map((item) => (
                <div key={item.id} className="flex gap-4 pb-4">
                  <div className="w-16 h-16 shrink-0 bg-gray-200/60 dark:bg-[#18181C]/80">
                    <img
                      src={item.thumbnail || item.images?.[0]}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1 dark:text-white/80">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900 mt-1 dark:text-indigo-400">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-gray-100 rounded-xl p-4 mt-8 dark:bg-[#18181C]/80">
            <h3 className="text-base font-medium text-slate-900 mb-6 dark:text-white">
              Order Summary
            </h3>

            <div className="space-y-4">
              <div className="flex justify-between">
                <p className="text-sm text-slate-500 font-medium dark:text-white/80">
                  Subtotal
                </p>
                <p className="text-slate-900 text-sm font-semibold dark:text-white/80">
                  ${finalSubtotal.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium dark:text-white/80">
                  Discount
                  <span className="ml-auto font-semibold text-green-600">
                    -${discount?.toFixed(2)}
                  </span>
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-sm text-slate-500 font-medium dark:text-white/80">
                  Delivery Charge
                </p>
                <p className="text-slate-900 text-sm font-semibold dark:text-white/80">
                  ${shipping}
                </p>
              </div>

              <div className="flex justify-between">
                <p className="text-sm text-slate-500 font-medium dark:text-white/80">
                  Platform Fee
                </p>
                <p className="text-slate-900 text-sm font-semibold dark:text-white/80">
                  ${handlingCharge}
                </p>
              </div>

              <div className="flex justify-between pt-3 border-t border-gray-300">
                <p className="text-[15px] font-semibold text-slate-900 dark:text-white">
                  Total
                </p>
                <p className="text-[15px] font-semibold text-indigo-700 dark:text-indigo-400">
                  ${finalTotal.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 px-6 py-4 text-center dark:bg-[#18181C]/80">
          <button
            onClick={() => window.history.back()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg dark:bg-white/30 dark:hover:bg-[#2c2c2c] transition"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
