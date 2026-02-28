const Ads = () => {
  const ads = [
    {
      img: "https://rukminim2.flixcart.com/fk-p-flap/960/460/image/0000e3ac0424ef23.png?q=60",
    },
    {
      img: "https://api.spicezgold.com/download/file_1734525653108_NewProject(20).jpg",
    },
    {
      img: "https://rukminim2.flixcart.com/fk-p-flap/960/460/image/80f1ffe1f685c8a7.jpg?q=60",
    },
    {
      img: "https://api.spicezgold.com/download/file_1734532742018_NewProject(22).jpg",
    },
  ];

  return (
    <div className="flex gap-3 mb-3 px-4 overflow-x-auto sm:overflow-visible flex-nowrap sm:flex-wrap no-scrollbar mt-5">
      {ads.map((item, i) => (
        <div
          key={i}
          className="
            min-w-70 
            sm:min-w-0 sm:w-[48%] 
            lg:w-[24%]
             rounded-2xl shadow-md overflow-hidden  cursor-pointer hover:scale-102
          "
        >
          <img
            src={item.img}
            alt="Products ads"
            className="w-full h-40 sm:h-52 lg:h-60"
          />
        </div>
      ))}
    </div>
  );
};

export default Ads;
