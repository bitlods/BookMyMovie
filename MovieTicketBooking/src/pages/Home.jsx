import backgroundImage from "../assets/background.png";
import Navbar from "../components/Navbar";



function Home() {
  return (
    
    <div className="min-h-screen bg-gray-50">
      <Navbar/>
      {/* Hero Section with Background Image */}
      <div
        className="relative h-screen bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4 pt-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-wide mb-4 drop-shadow-lg">
            WELCOME TO <br /> MOVIE BOOKING SYSTEM
          </h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Book your favorite movies and enjoy seamless ticket booking
            experience.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
