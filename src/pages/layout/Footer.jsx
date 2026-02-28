import { Link } from "react-router-dom";
import Logo from "../../assets/logo.png";
import Logo1 from "../../assets/logo2.png";

const Footer = () => {
  const links = ["Home", "About", "Contact", "FAQ"];
  const social = [
    { name: "Twitter", url: "https://twitter.com" },
    { name: "Instagram", url: "https://instagram.com" },
    { name: "Youtube", url: "https://youtube.com" },
    { name: "Linkedin", url: "https://linkedin.com" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white text-black dark:bg-[#080808] dark:text-white transition-colors duration-300">
      <div className="w-full max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-between gap-y-12 lg:gap-x-8">
          <div className="w-full md:w-[45%] lg:w-[35%] flex flex-col md:items-start text-center md:text-left">
            <Link to={"/"}>
              <img
                src={Logo}
                alt="Company Logo"
                className="w-55 dark:hidden "
              />
              <img
                src={Logo1}
                alt="Company Logo"
                className="w-55 hidden dark:block"
              />
            </Link>

            <p className="text-sm mt-4 max-w-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Inventore rem eius vero sequi labore laborum perspiciatis a,
              minus, sapiente temporibus excepturi blanditiis voluptas facilis
              nemo dicta dolorem consectetur Ab, animi.
            </p>
          </div>

          <div className="w-full text-center md:w-[45%] lg:w-[15%] flex flex-col md:items-start md:text-left">
            <h3 className="text-sm font-semibold">Important Links</h3>
            <div className="flex flex-col gap-2 mt-3">
              {links.map((item, i) => (
                <a
                  key={i}
                  href="/"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors hover:underline"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="w-full text-center md:w-[45%] lg:w-[15%] flex flex-col md:items-start md:text-left">
            <h3 className="text-sm font-medium">Social Links</h3>
            <div className="flex flex-col gap-2 mt-4">
              {social.map((item, i) => (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors hover:underline"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <div className="w-full md:w-[45%] lg:w-[25%] flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-sm font-medium">Subscribe for news</h3>
            <form onSubmit={handleSubmit}>
              <div className="flex items-center border gap-2 border-black/20 dark:border-white/20 h-13 max-w-80 w-full rounded-full overflow-hidden mt-4">
                <input
                  type="email"
                  placeholder="Enter your email.."
                  className="w-full h-full pl-6 outline-none text-sm bg-transparent placeholder-black/60 dark:placeholder-white/60"
                  required
                />
                <button
                  type="submit"
                  className="bg-indigo-500 hover:bg-indigo-600 text-white active:scale-95 transition w-56 h-10 rounded-full text-sm cursor-pointer mr-1.5"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="w-full h-px mt-10 mb-4 bg-gray-200 dark:bg-gray-700"></div>

        <div className="-m-5">
          <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm font-normal text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} Shopstic. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
