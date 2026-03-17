import React from 'react';
import Card from '../Card/Card';
import './Main.css';

const Main = ({ cards }) => {
  return (
    <main className="card-container">
      {cards.map((item) => (
        <Card 
          key={item.id} 
          title={item.title} 
          description={item.description} 
          image={item.image} 
        />
      ))}
    </main>
  );
};

export default Main;