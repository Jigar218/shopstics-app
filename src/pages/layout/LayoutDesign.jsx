import { Outlet } from "react-router-dom";

const LayoutDesign = () => {
  return (
    <div className="">
      <div className="">
        <Outlet />
      </div>
    </div>
  );
};

export default LayoutDesign;
