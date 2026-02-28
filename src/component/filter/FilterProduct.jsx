import { useState } from "react";
import { useSelector } from "react-redux";
import { selectUniqueCategory } from "../../selectors/GlobalSelector";
import { FaAngleUp } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";

const FilterProduct = ({
  selectedCategory,
  setSelectedCategory,
  selectedPrice,
  setSelectedPrice,
  selectedRating,
  setSelectedRating,
}) => {
  const categories = useSelector(selectUniqueCategory);
  const [open, setOpen] = useState(false);

  const toggleCategory = (cat) => {
    let updatedCategories;

    if (selectedCategory.includes(cat)) {
      updatedCategories = selectedCategory.filter((c) => c !== cat);
    } else {
      updatedCategories = [...selectedCategory, cat];
    }

    setSelectedCategory(updatedCategories);
  };
  const togglePrice = (value) => {
    let updated;

    if (selectedPrice.includes(value)) {
      updated = selectedPrice.filter((p) => p !== value);
    } else {
      updated = [...selectedPrice, value];
    }

    setSelectedPrice(updated);
  };

  const toggleRating = (value) => {
    let updated;

    if (selectedRating.includes(value)) {
      updated = selectedRating.filter((r) => r !== value);
    } else {
      updated = [...selectedRating, value];
    }

    setSelectedRating(updated);
  };

  return (
    <>
      <button
        className="md:hidden w-full border border-gray-300 dark:border-white/10 py-2 mb-2 rounded-lg flex justify-between items-center px-3 mt-1.5"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="font-medium">Filters</span>
        <span>{open ? <FaAngleUp /> : <FaAngleDown />}</span>
      </button>

      <div
        className={`border border-gray-200 dark:border-white/10 h-full p-2
        ${open ? "block" : "hidden"} md:block`}
      >
        <p className=" text-lg font-medium hidden md:block">Filters</p>

        <div className="mt-2">
          <p className="font-semibold px-2 mb-1">Category</p>
          <div className="pl-4 space-y-1">
            {categories.map((item) => (
              <label key={item.name} className="flex gap-2 capitalize">
                <input
                  type="checkbox"
                  className="accent-blue-600 appearance-auto"
                  checked={selectedCategory.includes(item.name)}
                  onChange={() => toggleCategory(item.name)}
                />
                {item.name}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <p className="font-medium px-2 mb-1">Price</p>
          <div className="pl-4 space-y-1">
            <label className="flex gap-2">
              <input
                type="checkbox"
                className="accent-blue-600 appearance-auto"
                checked={selectedPrice.includes("under100")}
                onChange={() => togglePrice("under100")}
              />
              Under $100
            </label>

            <label className="flex gap-2">
              <input
                type="checkbox"
                className="accent-blue-600 appearance-auto"
                checked={selectedPrice.includes("100-500")}
                onChange={() => togglePrice("100-500")}
              />
              $100 – $500
            </label>

            <label className="flex gap-2">
              <input
                type="checkbox"
                className="accent-blue-600 appearance-auto"
                checked={selectedPrice.includes("500-1000")}
                onChange={() => togglePrice("500-1000")}
              />
              $500 – ₹$k
            </label>

            <label className="flex gap-2">
              <input
                type="checkbox"
                className="accent-blue-600 appearance-auto"
                checked={selectedPrice.includes("above1000")}
                onChange={() => togglePrice("above1000")}
              />
              Above $1k
            </label>
          </div>
        </div>

        <div className="mt-3">
          <p className="font-medium px-2 mb-1">Rating</p>
          <div className="pl-4 space-y-1">
            <label className="flex gap-2">
              <input
                type="checkbox"
                checked={selectedRating.includes(4)}
                className="accent-blue-600 appearance-auto"
                onChange={() => toggleRating(4)}
              />
              4.0 & above
            </label>

            <label className="flex gap-2">
              <input
                type="checkbox"
                className="accent-blue-600 appearance-auto"
                checked={selectedRating.includes(3)}
                onChange={() => toggleRating(3)}
              />
              3.0 & above
            </label>

            <label className="flex gap-2">
              <input
                type="checkbox"
                className="accent-blue-600 appearance-auto"
                checked={selectedRating.includes(1)}
                onChange={() => toggleRating(1)}
              />
              1.0 & above
            </label>
          </div>
        </div>

        <button
          className="mt-4 text-sm text-blue-600 cursor-pointer hover:underline dark:text-blue-400"
          onClick={() => {
            setSelectedCategory([]);
            setSelectedPrice([]);
            setSelectedRating([]);
          }}
        >
          Clear Filters
        </button>
      </div>
    </>
  );
};

export default FilterProduct;
