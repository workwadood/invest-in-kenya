const Card = ({ title, description, icon: Icon }) => {
    return (
      <div className="bg-gray-100 shadow-sm hover:shadow-md transition-shadow rounded-lg p-4 flex flex-col items-center gap-3 cursor-pointer">
        <div className="text-blue-600 text-5xl flex justify-center">
          <Icon /> {/* render the component */}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 text-center">{title}</h3>
        <p className="text-gray-600 text-sm text-center">{description}</p>
      </div>
    );
  };
exporyt default QuickLinkCard;  