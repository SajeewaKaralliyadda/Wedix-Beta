import { FaShoppingCart, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const GiftShop = () => {
  const products = [
    {
      imgSrc: "../assets/g1.jpg",
      name: "Remarkable Gift",
      price: "Rs. 2500",
    },
    {
      imgSrc: "../assets/g2.png",
      name: "Send you Love",
      price: "Rs. 500",
    },
    {
      imgSrc: "../assets/g3.jpg",
      name: "Celebrate Together Card",
      price: "Rs. 1500",
    },
  ];

  return (
    <div className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4 text-center">
        <h2 className="H3 text-white">Gift Center</h2>
        <p className="P mt-2 max-w-2xl mx-auto text-gray-300">
          At our Gift Center, send meaningful gifts to your partner for every
          occasion. From custom items to unforgettable experiences, we help you
          show your love in unique ways.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-card-bg p-4 rounded-lg border border-LP900/50">
              <img
                src={product.imgSrc}
                alt={product.name}
                className="rounded-md w-full h-60 object-cover"
              />
              <div className="mt-4 flex justify-between items-center">
                <div>
                  <h3 className="H6 text-white text-left">{product.name}</h3>
                  <p className="P text-gray-400 text-left">{product.price}</p>
                </div>
                <button className="p-3 bg-black bg-opacity-30 rounded-full hover:bg-LP600 transition">
                  <FaShoppingCart />
                </button>
              </div>
              <button className="CTA mt-4 w-full bg-LP600 py-3 rounded-lg hover:bg-opacity-80 transition">
                Buy Now
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-center space-x-4 mt-12">
          <button className="bg-black bg-opacity-40 p-3 rounded-full hover:bg-opacity-60 transition">
            <FaArrowLeft />
          </button>
          <button className="bg-black bg-opacity-40 p-3 rounded-full hover:bg-opacity-60 transition">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiftShop;
