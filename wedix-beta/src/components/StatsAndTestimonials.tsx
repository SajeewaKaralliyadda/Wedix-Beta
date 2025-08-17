import { FaArrowLeft, FaArrowRight, FaQuoteRight } from "react-icons/fa";

const StatsAndTestimonials = () => {
  const stats = [
    { label: "AI Matchmaking", value: "120K+" },
    { label: "Horoscope Analysis", value: "120K+" },
    { label: "Vendor Directory", value: "150+" },
    { label: "Gift Sent", value: "32K+" },
  ];

  return (
    <div className="py-16 bg-brand-dark overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div className="relative pb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="H3 text-white">{stat.value}</p>
                <p className="P mt-1 text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-LP500 to-transparent"></div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Featured Profile */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-sm">
              <img
                src="../assets/niki.png"
                alt="Niki Malhotra"
                className="rounded-lg w-full"
              />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent rounded-b-lg">
                <h3 className="H6 text-white">Niki Malhotra / 24 years</h3>
                <p className="Small text-gray-300">Nugegoda</p>
              </div>
            </div>
            <button className="CTA mt-4 w-full max-w-sm bg-black bg-opacity-20 border border-gray-600 text-white py-3 rounded-lg flex items-center justify-center hover:bg-opacity-40 transition">
              View Profile <FaArrowRight className="ml-2" />
            </button>
            <div className="flex space-x-4 mt-6">
              <button className="bg-black bg-opacity-20 p-3 rounded-full hover:bg-opacity-40 transition">
                <FaArrowLeft />
              </button>
              <button className="bg-black bg-opacity-20 p-3 rounded-full hover:bg-opacity-40 transition">
                <FaArrowRight />
              </button>
            </div>
          </div>

          {/* Client Quote */}
          <div>
            <h2 className="H4 text-white mb-2">What our clients say</h2>
            <p className="P text-gray-400 mb-8">
              Rmet facilisi arcu odio urna aenean erat. Pellentesque i
            </p>

            <div className="bg-card-bg p-8 rounded-lg relative">
              <FaQuoteRight className="absolute top-6 right-6 text-7xl text-LP950 opacity-20" />
              <div className="flex items-center mb-4">
                <img
                  src="../assets/kamal.png"
                  alt="Kamal Wejenayake"
                  className="w-16 h-16 rounded-full mr-4"
                />
                <div>
                  <h4 className="H6 text-white">Kamal Wejenayake</h4>
                  <p className="Small text-gray-400">CEO/Managing Director</p>
                </div>
              </div>
              <p className="P italic text-gray-300">
                Sed ut diam amet accumsan in. Elementum lorem aliquam venenatis
                amet sit posuere sed sit. Aliquet suspendisse vitae placerat
                donec.Sed ut diam amet accumsan in. Elementum lorem aliquam
                venenatis amet sit posuere sed sit. Aliquet suspendisse vitae
                placerat donec.
              </p>
            </div>
            <div className="flex space-x-4 mt-6">
              <button className="bg-black bg-opacity-20 p-3 rounded-full hover:bg-opacity-40 transition">
                <FaArrowLeft />
              </button>
              <button className="bg-black bg-opacity-20 p-3 rounded-full hover:bg-opacity-40 transition">
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsAndTestimonials;
