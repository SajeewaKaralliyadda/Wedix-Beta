import { FaHeart, FaComment, FaArrowRight, FaArrowLeft } from "react-icons/fa";

const Blog = () => {
  const posts = [
    {
      imgSrc: "../assets/s1.png",
      category: "Category",
      date: "17 Jun 2025",
      title: "From Dream to Reality",
      description: "A comprehensive guide to planning your perfect wedding...",
      likes: "2.2k",
      comments: "60",
    },
    {
      imgSrc: "../assets/s2.jpg",
      category: "Category",
      date: "17 Jun 2025",
      title: "Love Doesn't Have to Break the Bank",
      description: "Master your wedding budget with essential tips...",
      likes: "2.2k",
      comments: "60",
    },
    {
      imgSrc: "../assets/s3.png",
      category: "Category",
      date: "17 Jun 2025",
      title: "Your Forever Starts Here",
      description:
        "Discover key aspects to consider when choosing your life partner...",
      likes: "2.2k",
      comments: "60",
    },
  ];

  return (
    <div className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4 text-center">
        <h2 className="H3 text-white">More Stories</h2>
        <p className="P text-gray-300 mt-2 max-w-xl mx-auto">
          From finding your perfect match to planning your special day, we
          provide end-to-end services
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div
              key={index}
              className="bg-card-bg p-4 rounded-lg text-left flex flex-col border border-LP900/50">
              <img
                src={post.imgSrc}
                alt={post.title}
                className="rounded-md w-full h-48 object-cover"
              />
              <div className="pt-4 flex-grow flex flex-col">
                <div className="Small flex justify-between items-center text-gray-400">
                  <span>{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="H6 text-white mt-2 font-semibold">
                  {post.title}
                </h3>
                <p className="P text-gray-300 mt-2 flex-grow">
                  {post.description}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between items-center">
                  <div className="flex items-center space-x-4 Small text-gray-400">
                    <span className="flex items-center">
                      <FaHeart className="mr-1" /> {post.likes}
                    </span>
                    <span className="flex items-center">
                      <FaComment className="mr-1" /> {post.comments}
                    </span>
                  </div>
                  <button className="CTA flex items-center text-white hover:text-LP500 transition-colors">
                    Read More <FaArrowRight className="ml-2" />
                  </button>
                </div>
              </div>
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

export default Blog;
