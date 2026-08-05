export default function AppPromo() {
  return (
    <section className="bg-zomato-light">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=700&q=60"
            alt="Zomato app on phone"
            className="w-full max-w-sm mx-auto rounded-2xl shadow-xl object-cover h-80"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-extrabold text-zomato-dark mb-4">
            Get the Zomato app
          </h2>
          <p className="text-gray-500 mb-6 max-w-md mx-auto md:mx-0">
            We will send you a link, open it on your phone to download the app
          </p>
          <div className="flex items-center gap-2 max-w-sm mx-auto md:mx-0 mb-6">
            <input
              type="tel"
              placeholder="Enter phone number"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-zomato-red"
            />
            <button className="bg-zomato-red text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-zomato-darkred transition-colors">
              Share
            </button>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Get it on Google Play"
              className="h-11"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
              alt="Download on the App Store"
              className="h-11"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
