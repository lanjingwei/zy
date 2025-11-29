import React, { useState } from 'react';
import Layout from './components/Layout';
import Background from './components/Background';
import GlassCard from './components/GlassCard';
import PoetryCard from './components/modules/PoetryCard';
import MusicCard from './components/modules/MusicCard';
import ZenCard from './components/modules/ZenCard';
import FateCard from './components/modules/FateCard';
import BooksCard from './components/modules/BooksCard';
import GameCard from './components/modules/GameCard';
import IChingCard from './components/modules/IChingCard';
import TimeCard from './components/modules/TimeCard';
import ContactCard from './components/modules/ContactCard';

// Define the card configuration type
type CardConfig = {
  id: string;
  component: React.ReactNode;
  defaultClass: string;
  delay: number;
};

// Initial state of the grid
const initialCards: CardConfig[] = [
  { 
    id: 'poetry', 
    component: <PoetryCard />, 
    defaultClass: "col-span-1 row-span-2 md:col-span-2 md:row-span-2",
    delay: 0.1 
  },
  { 
    id: 'music', 
    component: <MusicCard />, 
    defaultClass: "col-span-1 row-span-1 md:col-span-2 md:row-span-1",
    delay: 0.2 
  },
  { 
    id: 'time', 
    component: <TimeCard />, 
    defaultClass: "col-span-1 row-span-1 md:col-span-1 md:row-span-1",
    delay: 0.25 
  },
  { 
    id: 'zen', 
    component: <ZenCard />, 
    defaultClass: "col-span-1 row-span-1 md:col-span-1 md:row-span-1",
    delay: 0.3 
  },
  { 
    id: 'books', 
    component: <BooksCard />, 
    defaultClass: "col-span-1 row-span-2 md:col-span-1 md:row-span-2",
    delay: 0.35 
  },
  { 
    id: 'fate', 
    component: <FateCard />, 
    defaultClass: "col-span-1 row-span-1 md:col-span-1 md:row-span-1",
    delay: 0.4 
  },
  { 
    id: 'contact', 
    component: <ContactCard />, 
    defaultClass: "col-span-1 row-span-2 md:col-span-2 md:row-span-1",
    delay: 0.5 
  },
  { 
    id: 'iching', 
    component: <IChingCard />, 
    defaultClass: "col-span-1 row-span-1 md:col-span-2 md:row-span-1",
    delay: 0.45 
  },
  { 
    id: 'game', 
    component: <GameCard />, 
    defaultClass: "col-span-1 row-span-1 md:col-span-1 md:row-span-1",
    delay: 0.55 
  },
];

const App: React.FC = () => {
  const [cards, setCards] = useState<CardConfig[]>(initialCards);

  const handleReorder = (sourceId: string, targetId: string) => {
    if (sourceId === targetId) return;

    setCards((prevCards) => {
      const newCards = [...prevCards];
      const sourceIndex = newCards.findIndex((card) => card.id === sourceId);
      
      if (sourceIndex === -1) return prevCards;

      // Remove the source item
      const [movedItem] = newCards.splice(sourceIndex, 1);

      // Find the target index in the new array (after removal)
      let targetIndex = newCards.findIndex((card) => card.id === targetId);
      
      if (targetIndex === -1) {
        // Should not happen if logic is correct, but safe fallback
        targetIndex = newCards.length;
      }

      // Insert the item before the target, pushing the target (and subsequent items) down
      newCards.splice(targetIndex, 0, movedItem);

      return newCards;
    });
  };

  return (
    <>
      <Background />
      <Layout>
        {cards.map((card) => (
          <GlassCard 
            key={card.id}
            id={card.id}
            className={card.defaultClass}
            delay={card.delay}
            onReorder={handleReorder}
          >
            {card.component}
          </GlassCard>
        ))}
      </Layout>
    </>
  );
};

export default App;