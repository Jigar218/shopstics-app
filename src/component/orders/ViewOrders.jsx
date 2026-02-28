import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateInvoice } from "../invoice/invoicePdf";

const ViewOrders = () => {
  const [orders] = useState(() => {
    return JSON.parse(localStorage.getItem("orders")) || [];
  });
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold">No Orders Found</h2>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-[#080808] px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 ">Order History</h2>

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.orderId}
              className="bg-white dark:bg-[#080808]/20 rounded-xl border border-gray-300 dark:border-white/10 overflow-hidden p-6"
            >
              <div className="flex flex-wrap justify-between gap-6">
                <div className="max-w-96">
                  <div className="flex items-center gap-4">
                    <span className="text-[15px] font-semibold text-slate-600 dark:text-white">
                      {order.orderId}
                    </span>
                    <span className="px-3 py-1.5 bg-green-100 text-green-900 text-xs font-medium rounded-md dark:bg-green-900 dark:text-green-100">
                      {order.status}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mt-3 dark:text-white">
                    Placed on{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}{" "}
                    at{" "}
                    {new Date(order.createdAt).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">
                    {" "}
                    ${order.total.toFixed(2)}
                  </p>
                  <p className="text-slate-600 text-sm mt-2 dark:text-gray-400">
                    {" "}
                    {order.products.length} items
                  </p>
                </div>
              </div>

              <hr className="border-gray-300 my-6 dark:border-gray-500" />

              <div className="flex flex-wrap items-center gap-8">
                {order.products.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gray-100 p-1 rounded-md overflow-hidden dark:bg-[#18181C]">
                      <img
                        src={item.thumbnail || item.images?.[0]}
                        alt={item.title}
                        className="w-full h-full object-contain "
                      />
                    </div>
                    <div>
                      <p className="text-[15px] font-medium text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-600 mt-1 dark:text-gray-400">
                        {" "}
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate(`/orders/${order.orderId}`)}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm text-slate-900 font-medium cursor-pointer hover:bg-gray-50 transition flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    viewBox="0 0 511.999 511.999"
                  >
                    <path
                      d="M508.745 246.041c-4.574-6.257-113.557-153.206-252.748-153.206S7.818 239.784 3.249 246.035a16.896 16.896 0 0 0 0 19.923c4.569 6.257 113.557 153.206 252.748 153.206s248.174-146.95 252.748-153.201a16.875 16.875 0 0 0 0-19.922zM255.997 385.406c-102.529 0-191.33-97.533-217.617-129.418 26.253-31.913 114.868-129.395 217.617-129.395 102.524 0 191.319 97.516 217.617 129.418-26.253 31.912-114.868 129.395-217.617 129.395z"
                      data-original="#000000"
                    />
                    <path
                      d="M255.997 154.725c-55.842 0-101.275 45.433-101.275 101.275s45.433 101.275 101.275 101.275S357.272 311.842 357.272 256s-45.433-101.275-101.275-101.275zm0 168.791c-37.23 0-67.516-30.287-67.516-67.516s30.287-67.516 67.516-67.516 67.516 30.287 67.516 67.516-30.286 67.516-67.516 67.516z"
                      data-original="#000000"
                    />
                  </svg>
                  View Details
                </button>

                <button
                  onClick={() => generateInvoice(order)}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm text-slate-900 font-medium cursor-pointer hover:bg-gray-50 transition flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    viewBox="0 0 512 512"
                  >
                    <path
                      d="m433.798 106.268-96.423-91.222C327.119 5.343 313.695 0 299.577 0H116C85.673 0 61 24.673 61 55v402c0 30.327 24.673 55 55 55h280c30.327 0 55-24.673 55-55V146.222c0-15.049-6.27-29.612-17.202-39.954zM404.661 120H330c-2.757 0-5-2.243-5-5V44.636zM396 482H116c-13.785 0-25-11.215-25-25V55c0-13.785 11.215-25 25-25h179v85c0 19.299 15.701 35 35 35h91v307c0 13.785-11.215 25-25 25z"
                      data-original="#000000"
                    />
                    <path
                      d="M363 200H143c-8.284 0-15 6.716-15 15s6.716 15 15 15h220c8.284 0 15-6.716 15-15s-6.716-15-15-15zm0 80H143c-8.284 0-15 6.716-15 15s6.716 15 15 15h220c8.284 0 15-6.716 15-15s-6.716-15-15-15zm-147.28 80H143c-8.284 0-15 6.716-15 15s6.716 15 15 15h72.72c8.284 0 15-6.716 15-15s-6.716-15-15-15z"
                      data-original="#000000"
                    />
                  </svg>
                  Invoice
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewOrders;
