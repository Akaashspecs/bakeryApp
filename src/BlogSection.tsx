import { blogs } from "./utils";

const BlogSection = () => {
  return (
    <section className="py-16 bg-[#fffaf3]">
      <div className="max-w-7xl mx-auto px-5">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brown-800">Our Baking Blog</h2>
          <p className="mt-3 text-gray-600 max-w-xl mx-auto">
            Stories, recipes, and baking tips inspired by the hills of
            Uttarakhand.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="h-52 w-full object-cover"
              />

              <div className="p-5">
                <p className="text-sm text-gray-400">{blog.date}</p>
                <h3 className="text-xl font-semibold mt-2 text-gray-800">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mt-2 text-sm">{blog.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
