import React from 'react';
import Card from '../../common/QuickLinkCard'; // Assume you have a Card component
import { IoLightbulbOutline, IoBriefcaseOutline, IoInformationOutline, IoGlobeOutline, IoSchoolOutline, IoHeartOutline, IoNutritionOutline, IoBusinessOutline } from 'react-icons/io5'; // Using react-icons/io5 as an example

const QuickLinksGrid = () => {
  const cards = [
    {
      title: 'Why Kenya?',
      description: 'Discover compelling reasons why Kenya is ideal destination for next investment.',
      icon: <IoLightbulbOutline />,
    },
    {
      title: 'Business Opportunities',
      description: 'Explore high-potential sectors and emerging markets offering returns on investment',
      icon: <IoBriefcaseOutline />,
    },
    {
      title: 'Region Information',
      description: 'Detailed profiles of Kenya’s regions, highlighting all 47 Counties.',
      icon: <IoInformationOutline />,
    },
    {
      title: 'Government Services',
      description: 'Access essential government services and regulatory information for investors.',
      icon: <IoGlobeOutline />,
    },
    {
      title: 'Education by Country',
      description: 'Learn about educational facilities and workforce related programs in countries.',
      icon: <IoSchoolOutline />,
    },
    {
      title: 'Health by Country',
      description: 'Understand healthcare infrastructure and health initiatives across countries.',
      icon: <IoHeartOutline />,
    },
    {
      title: 'Agriculture',
      description: 'Discover sports facilities, development programs, events across countries.',
      icon: <IoNutritionOutline />,
    },
    {
      title: 'Tourism',
      description: 'Explore financial services, bank, investment opportunity available in each county.',
      icon: <IoBusinessOutline />,
    },
  ];

  return (
    <div className="quick-links-container">
      <h2 className="quick-links-title">Quick Links</h2>
      <div className="quick-links-grid">
        {cards.map((card, index) => (
          <Card key={index} {...card} />
        ))}
      </div>
    </div>
  );
};

export default QuickLinksGrid;