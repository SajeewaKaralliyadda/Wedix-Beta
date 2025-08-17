import { FiArrowRight } from "react-icons/fi";

const Hero = () => {
  return (
    <div className="relative pt-32 pb-16 md:pt-48 md:pb-24 bg-brand-dark overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute top-0 -left-1/4 w-full h-full bg-gradient-to-r from-LP950 to-transparent opacity-20 blur-3xl"
        aria-hidden="true"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Flex container for text + image */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start mt-16 grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10 ">
          {/* Left side text */}
          <div className="flex-1 text-left z-20">
            <h1 className="H1 text-white">Beyond the Swipe.</h1>
            <h1 className="H1 text-white mt-2">A Deeper Connection Awaits</h1>
            <p className="P mt-6 max-w-xl text-gray-300">
              Stop swiping, start connecting. Wedix uses advanced AI to
              understand you on a deeper level and introduces you to partners
              who are truly compatible. Your journey to "I do" begins here.
            </p>
            <div className="mt-8">
              <button className="CTA bg-transparent border border-gray-600 text-white px-8 py-3 rounded-full hover:bg-LP600 hover:border-LP600 transition duration-300">
                Get started
              </button>
            </div>
          </div>

          {/* Right side image (underneath) */}
          <div className="flex-1 relative lg:ml-12 mt-12 lg:mt-0">
            <img
              src="../assets/Hero.png"
              alt="AI matchmaking concept of a couple looking at each other with an android"
              className="max-w-2xl mx-auto opacity-80 relative z-0"
            />
          </div>
        </div>

        {/* Features grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-20">
          <div className="bg-card-bg p-6 rounded-lg border border-LP800">
            <div className="flex justify-between items-center mb-4">
              <h3 className="H6 text-white">AI Matchmaking</h3>
              <FiArrowRight className="text-gray-400" />
            </div>
            <p className="P text-gray-300 mb-4 h-20">
              Advanced AI algorithms to find your perfect match based on deep
              compatibility analysis
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Personality Analysis
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Compatibility Scoring
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Smart Recommendation
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Communication
              </span>
            </div>
          </div>

          <div className="bg-card-bg p-6 rounded-lg border border-LP800">
            <div className="flex justify-between items-center mb-4">
              <h3 className="H6 text-white">Horoscope Analysis</h3>
              <FiArrowRight className="text-gray-400" />
            </div>
            <p className="P text-gray-300 mb-4 h-20">
              AI-powered Vedic astrology analysis for relationship compatibility
              and future
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Birth Chart Creation
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Planetary Alignment
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Doshas Identification
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Compatibility Reports
              </span>
            </div>
          </div>

          <div className="bg-card-bg p-6 rounded-lg border border-LP800">
            <div className="flex justify-between items-center mb-4">
              <h3 className="H6 text-white">Gift Center</h3>
              <FiArrowRight className="text-gray-400" />
            </div>
            <p className="P text-gray-300 mb-4 h-20">
              Advanced AI algorithms to find your perfect match based on deep
              compatibility analysis
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Timeline Management
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Budget Planning
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Event Design
              </span>
              <span className="Small bg-gray-700 bg-opacity-50 px-3 py-1 rounded-full">
                Coordination
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
