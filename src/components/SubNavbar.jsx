import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './SubNavbar.css';

export default function SubNavbar() {
  const location = useLocation();
  const items = [
    { name: 'Womens', to: '/women' },
    { name: 'Mens', to: '/men' },
    { name: 'Kids', to: '/kids' },
    { name: 'Brands', to: '/' },
    { name: 'Offers', to: '/' },
  ];

  return (
    <div className="subnavbar">
      <div className="subnavbar-header">
        <h1>StepUp.in</h1>
      </div>

      <div className="subnavbar-links-container">
        <div className="subnav-hr"></div>
        <div className="subnavbar-links">
          {items.map(i => {
            const isActive = location.pathname === i.to && i.name !== 'Brands' && i.name !== 'Offers';
            return (
              <Link
                key={i.name}
                to={i.to}
                className={isActive ? 'subnavbar-link active' : 'subnavbar-link'}
              >
                {i.name}
              </Link>
            );
          })}
        </div>
        <div className="subnav-hr"></div>
      </div>
    </div>
  );
}
