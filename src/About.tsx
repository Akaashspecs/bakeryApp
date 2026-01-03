const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 grid gap-12 md:grid-cols-2 items-center">
        {/* Image */}
        <div className="relative">
          <img
            src="/cheesecake.jpg"
            alt="Baker in Uttarakhand"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
          <div className="absolute -bottom-6 -right-6 bg-[#8B4513] text-white px-6 py-4 rounded-xl shadow-lg hidden md:block">
            <p className="text-lg font-semibold">Freshly Baked</p>
            <p className="text-sm">In the Hills of Uttarakhand</p>
          </div>
        </div>

        {/* Content */}
        <div>
          <h2 className="text-4xl font-bold text-gray-800">About Our Bakery</h2>

          <p className="mt-5 text-gray-600 leading-relaxed">
            I’m a passionate baker based in the beautiful hills of Uttarakhand,
            where nature inspires every recipe. From crisp mountain mornings to
            cozy evenings, my bakery blends traditional techniques with local
            ingredients to create wholesome and delicious bakes.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            I believe in slow baking, honest ingredients, and flavors that
            remind you of home. Every bread, cake, and dessert is handcrafted
            with care, ensuring freshness, quality, and warmth in every bite.
          </p>

          {/* Highlights */}
          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="bg-[#fffaf3] p-4 rounded-xl">
              <h4 className="text-xl font-semibold text-[#8B4513]">100%</h4>
              <p className="text-sm text-gray-600">Fresh Ingredients</p>
            </div>
            <div className="bg-[#fffaf3] p-4 rounded-xl">
              <h4 className="text-xl font-semibold text-[#8B4513]">Local</h4>
              <p className="text-sm text-gray-600">Himalayan Produce</p>
            </div>
            <div className="bg-[#fffaf3] p-4 rounded-xl">
              <h4 className="text-xl font-semibold text-[#8B4513]">Handmade</h4>
              <p className="text-sm text-gray-600">With Love & Care</p>
            </div>
            <div className="bg-[#fffaf3] p-4 rounded-xl">
              <h4 className="text-xl font-semibold text-[#8B4513]">Quality</h4>
              <p className="text-sm text-gray-600">You Can Taste</p>
            </div>
          </div>

          {/* Button */}
        </div>
      </div>
    </section>
  );
};

export default About;
