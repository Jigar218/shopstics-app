const Services = () => {
  const offers = [
    {
      img: "https://ecommerce-fullstack-web-app.netlify.app/static/media/icon-1.5b1776e2a1d7ec897722f605a8118984.svg",
      title: "Best prices & offers",
      text: "Orders $50 or more",
    },
    {
      img: "https://ecommerce-fullstack-web-app.netlify.app/static/media/icon-2.622b96aa8375916171721496261f6986.svg",
      title: "Free delivery",
      text: "Orders $50 or more",
    },
    {
      img: "https://ecommerce-fullstack-web-app.netlify.app/static/media/icon-3.a41b48d5c6678b96129a842057548c86.svg",
      title: "Great daily deal",
      text: "Orders $50 or more",
    },
    {
      img: "https://ecommerce-fullstack-web-app.netlify.app/static/media/icon-4.84d7a8a08622e302a2d50459d2cddb62.svg",
      title: "Wide assortment",
      text: "Orders $50 or more",
    },
    {
      img: "https://ecommerce-fullstack-web-app.netlify.app/static/media/icon-5.e85986742a6c5c3748db8c239b11dd57.svg",
      title: "Easy returns",
      text: "Orders $50 or more",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <div
        className="
  max-w-full 
  bg-linear-to-br 
  from-[#d5ffec] to-[#edfff7]
  dark:from-[#111114] dark:to-[#18181C]
  p-5 md:p-8 md:mx-5 mb-4 rounded-2xl 
  flex flex-col-reverse md:flex-row items-center justify-between gap-6
"
      >
        <div className="w-full md:w-1/2">
          <h2
            className="
  px-2 md:px-6 text-2xl sm:text-3xl lg:text-4xl 
  font-medium 
  text-black dark:text-white
  opacity-80 dark:opacity-95
  leading-snug
"
          >
            Stay home & get your daily <br className="hidden sm:block" />
            needs from our shop
          </h2>

          <p className="px-2 md:px-6 mt-2 text-gray-500 dark:text-gray-400 text-sm sm:text-base lg:text-xl">
            Start your daily shopping with Nest Mart
          </p>
          <form onSubmit={handleSubmit}>
            <div
              className="
  flex items-center 
  bg-white dark:bg-[#080808]
  border border-black/20 dark:border-white/10
  rounded-full overflow-hidden 
  mt-5 mx-2 md:mx-6 max-w-md
"
            >
              <input
                type="email"
                placeholder="Enter your email..."
                className="
  w-full px-4 py-3 outline-none 
  text-sm placeholder:text-xs
  bg-transparent
  text-black dark:text-white
  placeholder:text-gray-400 dark:placeholder:text-gray-500
"
              />
              <button
                type="submit"
                className="
  bg-indigo-500 hover:bg-indigo-600
  dark:bg-indigo-600 dark:hover:bg-indigo-500
  text-white px-5 py-2 m-1 rounded-full 
  text-sm transition active:scale-95 whitespace-nowrap
"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://ecommerce-fullstack-web-app.netlify.app/static/media/newsletter.5931358dd220a40019fc.png"
            alt="newsletter"
            className="w-64 sm:w-80 md:w-full max-w-md"
          />
        </div>
      </div>

      <div>
        <div className="flex  overflow-x-auto  md:justify-evenly no-scrollbar gap-2 px-2 ">
          {offers.map((item, i) => (
            <div key={i} className="shrink-0 text-center cursor-pointer">
              <div
                className="
  mb-2 
  p-5
  w-70
  rounded-xl
  gap-5
  border border-gray-200 dark:border-white/10
  flex items-center justify-center mx-auto
  bg-[#f4f6fa] dark:bg-[#080808]
  hover:shadow-md dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]
  transition
"
              >
                <div>
                  <img src={item.img} alt={item.title} className="w-10 " />
                </div>
                <div>
                  <p className="text-sm font-medium capitalize text-left text-black dark:text-white">
                    {item.title}
                  </p>

                  <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400 capitalize">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Services;
