

import React from 'react'

const Signup = () => {
  return (
    <div>Signup</div>
  )
}

export default Signup

// import React, { useState } from 'react';

// const SignUp = () => {
//   const [activeTab, setActiveTab] = useState('signup');
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     password: '',
//   });

//   const handleTabChange = (tab) => {
//     setActiveTab(tab);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (activeTab === 'signup') {
//       console.log('Sign Up Data:', formData);
//       // Add sign-up logic here
//     } else {
//       console.log('Log In Data:', formData);
//       // Add log-in logic here
//     }
//   };

//   return (
//     <div className="relative min-h-screen bg-gray-50 flex items-center justify-center overflow-hidden">
//       <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
//       <div className="absolute top-0 left-0 w-80 h-80 bg-sky-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

//       <div className="relative z-10 p-8 bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4">
//         <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 text-center mb-2">
//           Create Your Account
//         </h2>
//         <p className="text-center text-sm text-gray-600 mb-6">
//           Join invest in Kenya today
//         </p>

//         <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
//           <button
//             onClick={() => handleTabChange('signup')}
//             className={`w-1/2 py-2 text-center rounded-lg transition-colors duration-300 ${
//               activeTab === 'signup' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-900'
//             }`}
//           >
//             Sign up
//           </button>
//           <button
//             onClick={() => handleTabChange('login')}
//             className={`w-1/2 py-2 text-center rounded-lg transition-colors duration-300 ${
//               activeTab === 'login' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-900'
//             }`}
//           >
//             Log in
//           </button>
//         </div>

//         <form className="space-y-6" onSubmit={handleSubmit}>
//           {activeTab === 'signup' && (
//             <>
//               <div>
//                 <label htmlFor="fullName" className="sr-only">Full Name</label>
//                 <input
//                   id="fullName"
//                   name="fullName"
//                   type="text"
//                   required
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   placeholder="Full name"
//                   className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                 />
//               </div>
//               <div>
//                 <label htmlFor="email" className="sr-only">Email address</label>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Email address"
//                   className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                 />
//               </div>
//               <div>
//                 <label htmlFor="password" className="sr-only">Password</label>
//                 <div className="relative">
//                   <input
//                     id="password"
//                     name="password"
//                     type="password"
//                     autoComplete="new-password"
//                     required
//                     value={formData.password}
//                     onChange={handleChange}
//                     placeholder="Password"
//                     className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                   />
//                   <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5">
//                     <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                       <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
//                       <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
//                     </svg>
//                   </span>
//                 </div>
//               </div>
//             </>
//           )}

//           {activeTab === 'login' && (
//             <>
//               <div>
//                 <label htmlFor="loginEmail" className="sr-only">Email address</label>
//                 <input
//                   id="loginEmail"
//                   name="email"
//                   type="email"
//                   autoComplete="email"
//                   required
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Email address"
//                   className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                 />
//               </div>
//               <div>
//                 <label htmlFor="loginPassword" className="sr-only">Password</label>
//                 <div className="relative">
//                   <input
//                     id="loginPassword"
//                     name="password"
//                     type="password"
//                     autoComplete="current-password"
//                     required
//                     value={formData.password}
//                     onChange={handleChange}
//                     placeholder="Password"
//                     className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                   />
//                   <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5">
//                     <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
//                       <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
//                       <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
//                     </svg>
//                   </span>
//                 </div>
//               </div>
//             </>
//           )}

//           <div className="pt-2">
//             <button
//               type="submit"
//               className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300"
//             >
//               {activeTab === 'signup' ? 'Sign up' : 'Log in'}
//             </button>
//           </div>
//         </form>

//         <div className="mt-6 text-center">
//           <div className="relative mb-6">
//             <div className="absolute inset-0 flex items-center">
//               <div className="w-full border-t border-gray-300"></div>
//             </div>
//             <div className="relative inline-block px-2 bg-white text-sm text-gray-500">
//               Or {activeTab === 'signup' ? 'sign up' : 'log in'} with
//             </div>
//           </div>

//           <div className="flex justify-center space-x-4">
//             <button className="flex items-center justify-center p-3 w-12 h-12 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors duration-300">
//               <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 48 48">
//                 <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,10.745,8.182,19.544,18.86,19.951V38.08h-4.328v-3.793h-0.342V24h21.083c0.166,0.597,0.258,1.205,0.258,1.815c0,4.406-3.738,7.962-8.31,7.962c-4.437,0-8.03-3.593-8.03-8.03s3.593-8.03,8.03-8.03c2.724,0,5.138,1.38,6.544,3.483L43.611,20.083z" />
//               </svg>
//             </button>
//             <button className="flex items-center justify-center p-3 w-12 h-12 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors duration-300">
//               <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M18.99 10.74c-.01-1.2-.55-2.22-1.42-2.96-.9-.74-2.03-1.1-3.32-1.1-.96 0-1.87.2-2.73.6l-.37-.8-1.57.9-.5.2c-.3-.2-.5-.4-.7-.5-.7-.4-1.5-.6-2.4-.6-1.5 0-2.8.4-3.9 1.2-1.1.8-1.7 1.9-1.9 3.2-.2 1.3.1 2.6.8 3.6.7 1.1 1.7 1.9 2.9 2.4.9.4 1.8.6 2.8.6 1.4 0 2.6-.4 3.7-1.1 1.1-.7 2-1.6 2.5-2.8l.2-.4.4.2c.7.4 1.5.6 2.4.6 1.1 0 2.2-.3 3.1-.9l.7-1.4-.5-.2c-.3-.2-.5-.4-.7-.5zm-4.3-1.4c-.6.3-.9.8-1.1 1.4-.2.6-.2 1.2-.1 1.8.1.6.3 1.1.6 1.5.3.4.6.7 1.1.9l.4.2.3-.6c.2-.5.5-1.1.7-1.7.2-.6.2-1.2.1-1.8-.1-.6-.3-1.1-.6-1.5-.3-.4-.6-.7-1.1-.9l-.4-.2-.3.6z" />
//               </svg>
//             </button>
//             <button className="flex items-center justify-center p-3 w-12 h-12 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors duration-300">
//               <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.588-1.333h2.412v-3h-3.979c-3.123 0-4.021 1.637-4.021 3.533v2.467z" />
//               </svg>
//             </button>
//           </div>
//         </div>

//         <p className="mt-6 text-xs text-gray-500 text-center">
//           By signing up, you agree to the <a href="#" className="underline text-blue-500">Terms of Service</a> and <a href="#" className="underline text-blue-500">Privacy Policy</a>.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default SignUp;