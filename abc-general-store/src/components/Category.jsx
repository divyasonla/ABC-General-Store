const Category = () => {
  const categories = [
    {
      name: "Groceries",
      img: "https://perfectsnacks.com/cdn/shop/articles/nrd-D6Tu_L3chLE-unsplash-e1587487205902_08b0ff99-6514-48bf-a4c2-15f70f60002b.jpg?v=1753901187",
    },
    {
      name: "Home Essentials",
      img: "https://sijialiweb.wordpress.com/wp-content/uploads/2018/09/homeessentials-showroom-mainentrance-spring2018.jpg",
    },
    {
      name: "Personal Care",
      img: "https://5.imimg.com/data5/QS/TO/MY-44941618/personal-care.jpg",
    },
    {
      name: "Snacks & Beverages",
      img: "https://image.cnbcfm.com/api/v1/image/103459147-20150309-8442-1118.jpg?v=1493209780",
    },
    {
      name: "Stationery",
      img: "https://vjmakeup.in/cdn/shop/files/IMG_2113_2.webp?v=1720801265&width=1946",
    },
    {
      name: "Cleaning Supplies",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzrQ734S8ljh4PsptcUJQPKIuQq5JSd7Iwgw&s",
    },
    {
      name: "Baby Care",
      img: "https://reliefline.net/wp-content/uploads/2024/08/baby-care-kit-1.jpg",
    },
    {
      name: "Kitchenware",
      img: "https://5.imimg.com/data5/UG/YI/RM/SELLER-30682016/kitchenware-500x500.jpg",
    },
  ];

  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold mb-8">Shop by Category</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={cat.img}
              alt={cat.name}
              className="rounded-full w-20 h-20 object-cover mb-3"
            />
            <h4 className="text-xl font-semibold">{cat.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
