import React, { useEffect, useRef, useState } from 'react';
import Tilt from 'react-parallax-tilt';

import styles from '../styles';
import { allCards } from '../assets';

const generateRandomCardImage = () => allCards[Math.floor(Math.random() * allCards.length)];

const Card = ({ card, title, restStyles, cardRef, playerTwo }) => {
  const [img, setImg] = useState(() => generateRandomCardImage());
  const isFirstRender = useRef(true);

  // Re-randomize card face when a new round starts (card object reference
  // changes because Battle re-fetches player data after RoundEnded).
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setImg(generateRandomCardImage());
  }, [card]);

  return (
    <Tilt>
      <div ref={cardRef} className={`${styles.cardContainer} ${restStyles}`}>
        <img src={img} alt="ace_card" className={styles.cardImg} />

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
