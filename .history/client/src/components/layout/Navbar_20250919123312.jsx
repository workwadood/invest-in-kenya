<div className="hidden lg:block">
  <Link
    to="/login"
    className="bg-[#4893E9] text-white px-6 py-2 rounded-md font-medium transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg"
  >
    Login
  </Link>
</div>

{/* Mobile + Tablet Menu */}
{isOpen && (
  <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-4">
    {navbarLinks.map((link) => (
      <Link
        key={link.id}
        to={link.path}
        className={`block text-gray-800 ${Colors.hover}`}
        onClick={() => setIsOpen(false)}
      >
        {link.title}
      </Link>
    ))}

    <Link
      to="/login"
      className="block text-center bg-[#4893E9] text-white px-4 py-2 rounded-md font-medium transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg"
    >
      Login
    </Link>
  </div>
)}