import Ads from "../../component/categories/Ads";
import Services from "../../component/categories/Services";
import Banner from "../../component/homePage/Banner";
import Categories from "../../component/homePage/Categories";
import FeaturesProduct from "../../component/homePage/FeaturesProduct";

const MainContent = () => {
  return (
    <div className="container mx-auto">
      <Banner />
      <Categories />

      <FeaturesProduct />
      <Ads />
      <Services />
    </div>
  );
};

export default MainContent;
