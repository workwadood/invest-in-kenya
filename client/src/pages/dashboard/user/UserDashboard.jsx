import React, { useState } from 'react';
// Assuming lucide-react icons are available for a clean look
// Using inline SVG placeholders for demonstration
const Icons = {
    LayoutDashboard: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>,
    Newspaper: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2z"/><path d="M8 8h8"/><path d="M8 12h8"/><path d="M8 16h6"/></svg>,
    Rocket: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21v-4"/><path d="M15 16l-3-3l-3 3"/><path d="M17.5 10.5l-5.5-5.5l-5.5 5.5"/><path d="M12 3a4 4 0 0 0-4 4v7.8c0 4.9 3 7.2 6 7.2s6-2.3 6-7.2V7a4 4 0 0 0-4-4z"/></svg>,
    Settings: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 1.94l-.15.1a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1 0-1.94l.15-.1a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
    DollarSign: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    Briefcase: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    FileText: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7l-5-5z"/><path d="M10 10h5"/><path d="M10 14h5"/><path d="M10 18h3"/></svg>,
};

// --- Component 1: Sidebar ---

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { name: 'Dashboard', icon: Icons.LayoutDashboard },
    { name: 'News Management', icon: Icons.Newspaper },
    { name: 'Promotions', icon: Icons.Rocket },
    { name: 'Settings', icon: Icons.Settings },
  ];

  return (
    <div className="w-full md:w-64 bg-white p-4 shadow-lg md:shadow-none h-auto md:h-full flex flex-col rounded-xl md:rounded-none">
      <h2 className="text-2xl font-bold text-gray-800 hidden md:block mb-6">User Menu</h2>
      <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto pb-2 md:pb-0">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`
              flex items-center space-x-3 p-3 rounded-xl transition duration-200 text-sm font-medium whitespace-nowrap
              ${activeTab === item.name
                ? 'bg-blue-600 text-white shadow-md hover:bg-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
              }
            `}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.name ? 'text-white' : 'text-gray-500'}`} />
            <span>{item.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

// --- Component 2: Dashboard Content ---

const StatCard = ({ title, value, unit, change, icon: Icon }) => {
    const isPositive = change.includes('+');
    return (
        <div className="bg-white p-5 rounded-2xl shadow-md border border-gray-100 hover:shadow-lg transition duration-300 flex flex-col justify-between">
            <div className="flex justify-between items-start">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">{title}</h3>
                <Icon className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-3xl font-bold text-gray-800 flex items-baseline mb-2">
                {unit && <span className="text-xl mr-1 text-gray-500">{unit}</span>}
                {value}
            </div>
            <p className={`text-xs font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {change}
            </p>
        </div>
    );
};

const ActivityItem = ({ icon: Icon, title, time, iconClass, description }) => (
    <div className="flex space-x-4 p-4 border-b last:border-b-0 border-gray-100 hover:bg-gray-50 transition duration-150 rounded-lg -mx-4">
        <div className={`p-2 rounded-lg flex-shrink-0 ${iconClass}`}>
            <Icon className="w-5 h-5 text-white" />
        </div>
        <div>
            <p className="text-sm font-semibold text-gray-800">{title}</p>
            {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
            <time className="text-xs text-gray-400 block mt-1">{time}</time>
        </div>
    </div>
);

const DashboardContent = () => {
    const activityData = [
        {
            icon: Icons.Briefcase,
            title: "New investment opportunity 'Nairobi Tech Hub' added.",
            time: "2 hours ago",
            iconClass: "bg-indigo-500",
        },
        {
            icon: Icons.Rocket,
            title: "Promotion 'Export Ready Program' is pending approval.",
            time: "3 days ago",
            iconClass: "bg-yellow-500",
        },
        {
            icon: Icons.Settings,
            title: "System update completed successfully.",
            time: "2 weeks ago",
            iconClass: "bg-gray-500",
        },
        {
            icon: Icons.Newspaper,
            title: "Your news article 'Kenya's Economic Outlook' published.",
            time: "Yesterday",
            iconClass: "bg-green-500",
        },
    ];

    return (
        <div className="p-4 sm:p-8 space-y-8">
            <h1 className="text-3xl font-extrabold text-gray-900 border-b pb-4 mb-8">
                Dashboard Overview
            </h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard
                    title="Total Investments"
                    value="12.5M"
                    unit="Ksh"
                    change="+15% from last month"
                    icon={Icons.DollarSign}
                />
                <StatCard
                    title="Active Opportunities"
                    value="2,350"
                    change="+20% this week"
                    icon={Icons.Briefcase}
                />
                <StatCard
                    title="Submitted News"
                    value="124"
                    change="+5 articles this month"
                    icon={Icons.FileText}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Quick Actions */}
                <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
                    <div className="space-y-4">
                        <button className="w-full bg-blue-600 text-white font-medium py-3 px-4 rounded-xl shadow-lg hover:bg-blue-700 transition duration-200 transform hover:scale-[1.01]">
                            Add New News Article
                        </button>
                        <button className="w-full bg-indigo-600 text-white font-medium py-3 px-4 rounded-xl shadow-lg hover:bg-indigo-700 transition duration-200 transform hover:scale-[1.01]">
                            Add New Business Promotion
                        </button>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
                    <div className="space-y-2">
                        {activityData.map((item, index) => (
                            <ActivityItem key={index} {...item} />
                        ))}
                    </div>
                </div>
            </div>
            
            {/* Placeholder for future charts/widgets */}
            <div className="min-h-40 bg-gray-100 rounded-2xl p-6 flex items-center justify-center border-2 border-dashed border-gray-300 text-gray-500">
                Data Visualization Area (e.g., Charts, Analytics Widgets)
            </div>

        </div>
    );
};


// --- Component 3: Main Layout ---

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Function to render content based on selected tab
  const renderContent = () => {
      switch (activeTab) {
          case 'Dashboard':
              return <DashboardContent />;
          case 'News Management':
              return <div className="p-8 text-2xl">News Management Section</div>;
          case 'Promotions':
              return <div className="p-8 text-2xl">Promotions Management Section</div>;
          case 'Settings':
              return <div className="p-8 text-2xl">User Settings Section</div>;
          default:
              return <DashboardContent />;
      }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter">
        {/* Mobile Sidebar Toggle */}
        <div className="md:hidden p-4 bg-white shadow-sm sticky top-0 z-10 flex justify-between items-center">
             <h1 className="text-xl font-bold text-gray-900">{activeTab}</h1>
             <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                className="p-2 rounded-lg text-gray-600 bg-gray-100 hover:bg-gray-200"
                aria-label="Toggle menu"
            >
                {/* Hamburger Icon */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </button>
        </div>

        <div className="flex relative">
            {/* Sidebar (Mobile Slide-out) */}
            <div className={`
                fixed inset-y-0 left-0 z-20 transform transition-transform duration-300 ease-in-out
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                md:relative md:translate-x-0 md:flex-shrink-0 md:w-64
                bg-white
                shadow-xl md:shadow-none
                h-screen md:h-auto
            `}>
                <Sidebar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} />
            </div>

            {/* Main Content Area */}
            <main className="flex-1 min-w-0">
                {renderContent()}
            </main>
        </div>
    </div>
  );
};

export default UserDashboard;