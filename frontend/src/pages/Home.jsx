import Form from "../components/Form";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-purple-100">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Navbar */}

        <nav className="flex justify-between items-center mb-16">

          <h1 className="text-4xl font-bold text-pink-600">
            She Can Foundation
          </h1>

         <div className="flex gap-4">

  <button className="border-2 border-pink-500 text-pink-500 px-6 py-3 rounded-full hover:bg-pink-500 hover:text-white transition duration-300">
    About Us
  </button>

  <a href="/login">

    <button className="bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition duration-300 shadow-lg">
      Admin Login
    </button>

  </a>

</div>

        </nav>

        {/* Hero Section */}

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Section */}

          <div>

            <p className="bg-pink-100 text-pink-600 inline-block px-5 py-2 rounded-full mb-6 font-medium">
              Empowering Girls Through Education & Technology
            </p>

            <h1 className="text-6xl font-bold leading-tight text-gray-800 mb-6">
              Every Girl <br />

              <span className="text-pink-500">
                Deserves
              </span>

              {" "}An Opportunity
            </h1>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              She Can Foundation is dedicated to empowering women
              and students by providing access to technology,
              mentorship, workshops, and opportunities that help
              them grow into future leaders.
            </p>

            {/* Buttons */}

            <div className="flex gap-5 mb-10">

              <button className="bg-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:bg-pink-600 transition duration-300 shadow-lg">
                Join Community
              </button>

              <button className="border-2 border-pink-500 text-pink-500 px-8 py-4 rounded-xl font-semibold hover:bg-pink-500 hover:text-white transition duration-300">
                Learn More
              </button>

            </div>

            {/* Stats */}

            <div className="flex gap-5 flex-wrap">

              <div className="bg-white p-6 rounded-2xl shadow-xl text-center w-44">

                <h2 className="text-4xl font-bold text-pink-500">
                  500+
                </h2>

                <p className="text-gray-500 mt-2">
                  Students Empowered
                </p>

              </div>

              <div className="bg-white p-6 rounded-2xl shadow-xl text-center w-44">

                <h2 className="text-4xl font-bold text-pink-500">
                  100+
                </h2>

                <p className="text-gray-500 mt-2">
                  Workshops Conducted
                </p>

              </div>

            </div>

          </div>

          {/* Right Section */}

          <Form />

        </div>

      </div>

    </div>
  );
};

export default Home;