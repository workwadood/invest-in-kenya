import React from 'react';
import OpportunityCard from './OpportunityCard';

const RightPanel = ({ filteredOpportunities, searchQuery, setSearchQuery }) => (
  <div className="flex-grow p-4 lg:p-8">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Explore by County</h2>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search County"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full py-3 px-6 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-500"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOpportunities.length > 0 ? (
          filteredOpportunities.map((op, index) => (
            <OpportunityCard key={index} {...op} />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 text-lg">
            No opportunities found.
          </div>
        )}
      </div>
    </div>
  </div>
);

export default RightPanel;