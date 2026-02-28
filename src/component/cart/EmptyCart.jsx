import { useNavigate } from "react-router-dom";
import Cartpic from "../../assets/emptycart.png";
const EmptyCart = () => {
  const navigate = useNavigate();
  return (
    <div className="pt-5 ">
      <img src={Cartpic} alt="Empty cart" className="mx-auto  w-80 " />
      <p className="text-center text-[20px]">Your cart is empty! </p>
      <p className="text-center text-[13px] mt-1">Add items to it now.</p>
      <button
        onClick={() => navigate("/products")}
        className="flex mx-auto border w-50 justify-center mt-1 mb-1 bg-blue-500 text-white py-2
         dark:bg-blue-600 rounded-md hover:bg-blue-600 transition"
      >
        Shop Now
      </button>
    </div>
  );
};

export default EmptyCart;
