export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-5xl bg-white shadow-lg flex flex-col md:flex-row rounded-r-xl">

        <div className="hidden md:flex items-center justify-center w-1/2 relative">
          <div className="bg-gray-50 rounded-3xl p-6 relative overflow-visible">
            <img
              src="/logo.png"
              alt="Login"
              className="w-[600px] relative -right-10"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between w-full md:w-1/2 p-10">
        
          <div className="flex justify-end text-sm text-gray-500 mb-10">
            <span>Don’t have an account? </span>
            <a href="#" className="ml-1 font-semibold text-black hover:underline">
              Sign up
            </a>
          </div>

          
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Sign in</h2>
            <p className="text-sm text-black mb-6">Sign in with Open account</p>

            <div className="flex justify-center space-x-3 mt-4 mb-8">
              <button className="flex items-center justify-center px-3 py-2 bg-white border rounded-lg shadow-sm text-sm w-28">
                <img src="google-logo.png" alt="Google" className="w-4 h-4 mr-2" />
                Google
              </button>
              <button className="flex items-center justify-center px-3 py-2 bg-white border rounded-lg shadow-sm text-sm w-28">
                <img src="apple-logo.png" alt="Apple" className="w-4 h-4 mr-2" />
                Apple 
              </button>
            </div>
            
            <p className="text-sm text-black mb-4">Or continue with email address</p>

            <form className="flex flex-col gap-4">
              <input
                type="email"
                placeholder="Email address"
                className="w-full px-4 py-2 rounded-xl bg-gray-100 focus:ring focus:ring-blue-300 outline-none"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-2 rounded-xl bg-gray-100 focus:ring focus:ring-blue-300 outline-none"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-full hover:bg-blue-700 transition"
              >
                Start trading
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
