import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { CustomButton, CustomInput, PageHOC } from '../components';
import { useGlobalContext } from '../context';
import styles from '../styles';

const Home = () => {
  const { contract, walletAddress, gameData, setShowAlert, setErrorMessage } = useGlobalContext();
  const [playerName, setPlayerName] = useState('');
  const [playerTokenMissing, setPlayerTokenMissing] = useState(false);
  const navigate = useNavigate();

  const handleClick = async () => {
    try {
      const playerExists = await contract.isPlayer(walletAddress);

      if (!playerExists) {
        await contract.registerPlayer(playerName, playerName, { gasLimit: 500000 });

        setShowAlert({
          status: true,
          type: 'info',
          message: `${playerName} is being summoned!`,
        });

        setTimeout(() => navigate('/create-battle'), 8000);
      }
    } catch (error) {
      setErrorMessage(error);
    }
  };

  const handleCreateToken = async () => {
    try {
      await contract.createRandomGameToken(playerName, { gasLimit: 500000 });

      setShowAlert({
        status: true,
        type: 'info',
        message: 'Your game token is being created!',
      });

      setTimeout(() => navigate('/create-battle'), 8000);
    } catch (error) {
      setErrorMessage(error);
    }
  };

  useEffect(() => {
    const checkPlayerStatus = async () => {
      const playerExists = await contract.isPlayer(walletAddress);
      const playerTokenExists = await contract.isPlayerToken(walletAddress);

      if (playerExists && playerTokenExists) {
        navigate('/create-battle');
      } else if (playerExists && !playerTokenExists) {
        setPlayerTokenMissing(true);
      }
    };

    if (contract) checkPlayerStatus();
  }, [contract]);

  useEffect(() => {
    if (gameData.activeBattle) {
      navigate(`/battle/${gameData.activeBattle.name}`);
    }
  }, [gameData]);

  return (
    walletAddress && (
      <div className="flex flex-col">
        <CustomInput
          label="Name"
          placeHolder="Enter your player name"
          value={playerName}
          handleValueChange={setPlayerName}
        />

        {playerTokenMissing ? (
          <>
            <p className={`${styles.normalText} mt-3`}>
              Your account is already registered, but your game token is missing.
              Create a new token to continue.
            </p>

            <CustomButton
              title="Create Token"
              handleClick={handleCreateToken}
              restStyles="mt-6"
            />
          </>
        ) : (
          <CustomButton
            title="Register"
            handleClick={handleClick}
            restStyles="mt-6"
          />
        )}
      </div>
    )
  );
};

export default PageHOC(
  Home,
  <>
    Welcome to Avax Gods <br /> a Web3 NFT Card Game
  </>,
  <>
    Connect your wallet to start playing <br /> the ultimate Web3 Battle Card
    Game
  </>,
);
