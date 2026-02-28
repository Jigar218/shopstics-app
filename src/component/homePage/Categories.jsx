import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from "../../feature/order/fetchOrder";
import { selectUniqueCategory } from "../../selectors/GlobalSelector";
import { Link } from "react-router-dom";

const Categories = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectUniqueCategory);
  const { loading } = useSelector((state) => state.products);

  const bgColors = ["#FFFFFA", "#FEEFEA", "#DEF3FF", "#FDF0FF", "#FFE8F8"];

  useEffect(() => {
    dispatch(fetchProduct());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex gap-6 mt-6 md:justify-center">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="p-3 text-center">
            <div
              className="w-20 h-20 md:w-28 md:h-28 rounded-full animate-pulse mx-auto"
              style={{
                backgroundColor: bgColors[index % bgColors.length],
              }}
            />
            <div
              style={{
                backgroundColor: bgColors[index % bgColors.length],
              }}
              className="h-4 w-16 bg-gray-200 rounded mt-3 mx-auto animate-pulse"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="">
      <h6 className=" font-medium text-2xl px-4 md:px-10 mt-4 mb-2">
        Featured Categories
      </h6>

      <div className="flex gap-5 px-4  md:gap-6 mt-2 py-2 lg:px-5 overflow-x-auto  md:justify-evenly no-scrollbar">
        {data.map((item, index) => (
          <Link
            key={item.name}
            to={`/products?category=${item.name}`}
            // to={`/product/category/${item.name}`}
            className="shrink-0 text-center cursor-pointer"
          >
            <div
              key={item.name}
              className="shrink-0 text-center cursor-pointer"
            >
              <div
                style={{
                  backgroundColor: bgColors[index % bgColors.length],
                }}
                className="
              w-20 h-20 md:w-32 md:h-32 rounded-full
              border border-gray-200
              flex items-center justify-center mx-auto
              shadow-sm
              transition-all duration-300 ease-out
              hover:-translate-y-1 hover:shadow-xl
              active:scale-95
            "
              >
                <img
                  src={item.thumbnail}
                  alt={item.name}
                  className=" object-contain"
                />
              </div>

              <p className="mt-3 text-xl font-medium capitalize">{item.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
