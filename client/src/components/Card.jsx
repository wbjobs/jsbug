import React, { useMemo } from 'react';
import Tilt from 'react-parallax-tilt';

import styles from '../styles';
import { allCards } from '../assets';

const generateRandomCardImage = () => allCards[Math.floor(Math.random() * allCards.length)];

const Card = ({ card, title, restStyles, cardRef }) => {
  // Pick a new card face only when the player's data changes (round end or new
  // battle). `card` is a state object whose reference stays stable across
  // unrelated re-renders, so the face is re-randomized once per round instead
  // of on every render (which would flicker).
  const cardImage = useMemo(() => generateRandomCardImage(), [card]);

  return (
    <Tilt>
      <div ref={cardRef} className={`${styles.cardContainer} ${restStyles}`}>
        <img src={cardImage} alt="ace_card" className={styles.cardImg} />

        <div className={`${styles.cardPointContainer} sm:left-[21.2%] left-[22%] ${styles.flexCenter}`}>
          <p className={`${styles.cardPoint} text-yellow-400`}>{card.att}</p>
        </div>
        <div className={`${styles.cardPointContainer} sm:right-[14.2%] right-[15%] ${styles.flexCenter}`}>
          <p className={`${styles.cardPoint} text-red-700`}>{card.def}</p>
        </div>

        <div className={`${styles.cardTextContainer} ${styles.flexCenter}`}>
          <p className={styles.cardText}>{title}</p>
        </div>
      </div>
    </Tilt>
  );
};

export default Card;
