import { useState } from "react";
import { FaCheck } from "react-icons/fa";

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <div className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4 text-center">
        <h2 className="H3 text-white">Simple, Transparent Pricing</h2>
        <p className="P text-gray-300 mt-2">
          Choose the perfect plan for your needs with simple pricing options
        </p>

        <div className="mt-8 flex justify-center">
          <div className="bg-black bg-opacity-30 p-1 rounded-full flex items-center">
            <button
              onClick={() => setIsYearly(true)}
              className={`CTA px-4 py-2 rounded-full transition-colors duration-300 ${
                isYearly ? "bg-LP600" : "text-white"
              }`}>
              Yearly{" "}
              <span className="XS bg-pink-800 text-white px-2 py-0.5 rounded-full ml-1">
                Save 20%
              </span>
            </button>
            <button
              onClick={() => setIsYearly(false)}
              className={`CTA px-4 py-2 rounded-full transition-colors duration-300 ${
                !isYearly ? "bg-LP600" : "text-white"
              }`}>
              Monthly
            </button>
          </div>
        </div>

        <div className="mt-6 max-w-3xl mx-auto bg-card-bg p-4 rounded-lg flex items-center justify-between border border-pink-500/50">
          <div className="text-left">
            <p className="H6 font-bold text-white">🚀 Launch Special Offer</p>
            <p className="Small text-gray-400">
              Limited time discount for early adopters
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="Small text-gray-400">
              Use code <strong className="text-white font-mono">WED001</strong>
            </span>
            <span className="H5 font-bold text-pink-500">20% OFF</span>
            <span className="Small text-gray-400">on all plans</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Plan Cards */}
          <div className="bg-card-bg p-8 rounded-lg text-left border border-gray-700">
            <h3 className="H5 font-bold text-white">Starter</h3>
            <p className="H4 mt-4">
              $12<span className="H6 text-gray-400">/mo</span>{" "}
              <span className="H6 text-gray-500 line-through">$15/mo</span>
            </p>
            <p className="P mt-2 text-gray-400 h-24">
              Choose a plan that fits your journey. No hidden fees, just a clear
              path to finding your love.
            </p>
            <ul className="P mt-6 space-y-3">
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> View unlimited
                profiles
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Receive AI-driven
                matches
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Send 10
                introductions per month
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Basic compatibility
                reports
              </li>
            </ul>
            <button className="CTA mt-8 w-full border border-gray-500 py-3 rounded-full hover:border-LP600 hover:text-LP600 hover:bg-LP600/10 transition">
              Get started
            </button>
          </div>

          <div className="bg-card-bg p-8 rounded-lg text-left border-2 border-LP600 relative">
            <span className="Small absolute -top-4 right-8 bg-LP600 px-4 py-1 rounded-full font-semibold">
              Most Popular
            </span>
            <h3 className="H5 font-bold text-white">Starter</h3>
            <p className="H4 mt-4">
              $20<span className="H6 text-gray-400">/mo</span>{" "}
              <span className="H6 text-gray-500 line-through">$30/mo</span>
            </p>
            <p className="P mt-2 text-gray-400 h-24">
              Unlock the platform's full potential with unlimited communication
              and advanced insights.
            </p>
            <ul className="P mt-6 space-y-3">
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Everything in
                Starter, plus
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Unlimited
                introductions
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Advanced personality
                analytics
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> See who has viewed
                your profile
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Priority customer
                support
              </li>
            </ul>
            <button className="CTA mt-8 w-full bg-LP600 py-3 rounded-full hover:bg-opacity-80 transition">
              Get started
            </button>
          </div>

          <div className="bg-card-bg p-8 rounded-lg text-left border border-gray-700">
            <h3 className="H5 font-bold text-white">Starter</h3>
            <p className="H4 mt-4">
              $50<span className="H6 text-gray-400">/mo</span>{" "}
              <span className="H6 text-gray-500 line-through">$65/mo</span>
            </p>
            <p className="P mt-2 text-gray-400 h-24">
              Combine our powerful AI with the personalized support of a
              dedicated matchmaking expert.
            </p>
            <ul className="P mt-6 space-y-3">
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Everything in
                Premium, plus
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Dedicated human
                matchmaker
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> Personalized profile
                review
              </li>
              <li className="flex items-center">
                <FaCheck className="text-green-500 mr-3" /> 3 curated matches
                per week
              </li>
            </ul>
            <button className="CTA mt-8 w-full border border-gray-500 py-3 rounded-full hover:border-LP600 hover:text-LP600 hover:bg-LP600/10 transition">
              Get started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
