import React from 'react';

const Card = ({ title, description, icon }) => {
  return (
    <div className="quick-link-card px-2 py-3">
      <div className="icon-container">{icon}</div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
};

export default Card;