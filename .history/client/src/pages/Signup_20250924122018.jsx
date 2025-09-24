import React, { useState } from 'react';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data submitted:', formData);
    // You can add your form submission logic here
  };

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center font-[Inter]">
      <div className="relative w-full max-w-7xl flex flex-col md:flex-row items-center justify-center md:h-[600px] p-6 md:p-12">
        {/* Main Content Card */}
        <div className="bg-white rounded-3xl shadow-xl flex flex-col p-8 md:p-12 z-10 w-full md:w-2/5 max-w-md">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">Create Your Account</h1>
          <p className="text-gray-600 text-lg mb-8">Join invest in Kenya today</p>

          {/* "Sign up" button at the top */}
          <button className="bg-gray-200 text-gray-700 py-3 rounded-2xl w-full mb-6 text-lg font-semibold">
            Sign up
          </button>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                type="text"
                name="fullName"
                placeholder="Full name"
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                value={formData.fullName}
                onChange={handleInputChange}
              />
            </div>
            <div className="mb-4">
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
            <div className="mb-6 relative">
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                value={formData.password}
                onChange={handleInputChange}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                >
                  <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                  <path
                    fillRule="evenodd"
                    d="M1.323 11.447C2.811 6.976 7.027 3.75 12.001 3.75c4.975 0 9.19 3.226 10.678 7.697a11.01 11.01 0 00-2.63-2.617c-2.822-2.83-6.522-3.805-10.048-3.03l-1.322 1.322a3.75 3.75 0 11-1.306-1.306L2.695 6.945c-2.735 2.735-3.69 6.78-2.66 9.54a10.999 10.999 0 002.73 2.651l1.32-1.32A3.75 3.75 0 112.595 18.06z"
                    clipRule="evenodd"
                  />
                  <path d="M18.823 11.447c-1.488 4.471-5.703 7.697-10.677 7.697-4.975 0-9.19-3.226-10.678-7.697l-1.322-1.322a11.01 11.01 0 00-2.63-2.617c-2.822-2.83-6.522-3.805-10.048-3.03l-1.322 1.322z" />
                </svg>
              </span>
            </div>
            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-2xl w-full text-lg font-semibold transition-all duration-200">
              Sign up
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-t border-gray-300" />
            <span className="mx-4 text-gray-500 text-sm">Or Sign up with</span>
            <hr className="flex-grow border-t border-gray-300" />
          </div>

          {/* Social Sign-in */}
          <div className="flex justify-between space-x-4 mb-8">
            <button className="flex-1 bg-white border border-gray-300 rounded-2xl p-3 flex items-center justify-center hover:bg-gray-50 transition-all duration-200">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2">
                <path d="M22.56 12.24c0-.79-.07-1.54-.18-2.29H12v4.3h5.9c-.22 1.25-.9 2.45-2 3.32v.01h3.45c2.02-1.85 3.19-4.57 3.19-7.14z" fill="#4285F4"/>
                <path d="M12 24c3.24 0 5.92-1.07 7.89-2.91L16.44 17.6c-1.12.83-2.58 1.33-4.44 1.33-3.43 0-6.32-2.32-7.37-5.46H1.92v2.79C3.89 21.08 7.6 24 12 24z" fill="#34A853"/>
                <path d="M4.63 14.09A8.342 8.342 0 014.28 12c0-.72.12-1.42.35-2.09V6.9H1.92c-.8 1.58-1.28 3.39-1.28 5.27s.48 3.69 1.28 5.27L4.63 14.09z" fill="#FBBC04"/>
                <path d="M12 4.75c1.77 0 3.37.59 4.62 1.74l3.08-3.08C17.92 1.22 14.97 0 12 0 7.6 0 3.89 2.92 1.92 6.91l2.71 2.02A8.343 8.343 0 0112 4.75z" fill="#EA4335"/>
              </svg>
            </button>
            <button className="flex-1 bg-white border border-gray-300 rounded-2xl p-3 flex items-center justify-center hover:bg-gray-50 transition-all duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mr-2">
                <path d="M12 2.65c.98 0 1.95-.08 2.91-.23a.985.985 0 011.02.94c0 .5-.47.9-1.03.95-1.9.3-3.82.46-5.75.46-1.94 0-3.86-.16-5.76-.46a.99.99 0 01-1.03-.95c0-.5.48-.9 1.03-.95 1.48-.22 2.98-.33 4.5-.33zM12 4.75c-3.1 0-6.07.72-8.7 2.05a.998.998 0 00-.54 1.2c.22.42.66.58 1.14.37C4.68 7.3 7.82 6.5 12 6.5c4.18 0 7.32.8 8.1 1.87.48.21.92.05 1.14-.37a.998.998 0 00-.54-1.2C18.07 5.47 15.1 4.75 12 4.75zM12 8.5c-3.1 0-6.07.72-8.7 2.05a.998.998 0 00-.54 1.2c.22.42.66.58 1.14.37C4.68 11.05 7.82 10.25 12 10.25c4.18 0 7.32.8 8.1 1.87.48.21.92.05 1.14-.37a.998.998 0 00-.54-1.2C18.07 9.22 15.1 8.5 12 8.5zM12 12.25c-3.1 0-6.07.72-8.7 2.05a.998.998 0 00-.54 1.2c.22.42.66.58 1.14.37C4.68 14.8 7.82 14 12 14c4.18 0 7.32.8 8.1 1.87.48.21.92.05 1.14-.37a.998.998 0 00-.54-1.2C18.07 12.97 15.1 12.25 12 12.25zM12 16c-3.1 0-6.07.72-8.7 2.05a.998.998 0 00-.54 1.2c.22.42.66.58 1.14.37C4.68 18.55 7.82 17.75 12 17.75c4.18 0 7.32.8 8.1 1.87.48.21.92.05 1.14-.37a.998.998 0 00-.54-1.2C18.07 16.72 15.1 16 12 16zM12 19.75c-3.1 0-6.07.72-8.7 2.05a.998.998 0 00-.54 1.2c.22.42.66.58 1.14.37C4.68 22.3 7.82 21.5 12 21.5c4.18 0 7.32.8 8.1 1.87.48.21.92.05 1.14-.37a.998.998 0 00-.54-1.2C18.07 20.47 15.1 19.75 12 19.75z" />
              </svg>
            </button>
            <button className="flex-1 bg-white border border-gray-300 rounded-2xl p-3 flex items-center justify-center hover:bg-gray-50 transition-all duration-200">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 5.068 3.731 9.255 8.583 9.944v-7.05h-2.583v-2.894h2.583V9.5c0-2.544 1.554-3.93 3.82-3.93 1.085 0 2.016.08 2.29.117v2.518h-1.487c-1.205 0-1.439.574-1.439 1.415v1.85h2.812l-.462 2.894h-2.35v7.05C18.269 21.255 22 17.068 22 12c0-5.523-4.477-10-10-10z" fill="#1877F2"/>
              </svg>
            </button>
          </div>

          {/* Terms and Privacy */}
          <p className="text-gray-500 text-xs text-center">
            By signing up, you agree to the <a href="#" className="text-blue-500 hover:underline">Terms of Service</a> and <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>.
          </p>
        </div>

        {/* Circular background shape on the right */}
        <div className="hidden md:block w-3/5 h-full absolute right-0 top-0 overflow-hidden">
          <div className="bg-blue-300 w-full h-[150%] rounded-[50%] absolute -right-1/3 top-1/2 -translate-y-1/2 -z-0"></div>
        </div>
      </div>
    </div>
  );
};

export default Signup;