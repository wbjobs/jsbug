import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { CustomButton, CustomInput, PageHOC } from '../components';
import { useGlobalContext } from '../context';

const Home = () => {
  const { contract, walletAddress, gameData, setShowAlert, setErrorMessage } = useGlobalContext();
  const [playerName, setPlayerName] = useState('');
  const [playerExists, setPlayerExists] = useState(false);
  const [playerTokenExists, setPlayerTokenExists] = useState(false);
  const navigate = useNavigate();

  const handleClick = async () => {
    try {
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
      await contract.createRandomGameToken(playerName || 'Player', { gasLimit: 500000 });

      setShowAlert({
        status: true,
        type: 'info',
        message: 'Creating your game token...',
      });

      setTimeout(() => navigate('/create-battle'), 8000);
    } catch (error) {
      setErrorMessage(error);
    }
  };

  useEffect(() => {
    const checkPlayerStatus = async () => {
      const exists = await contract.isPlayer(walletAddress);
      const tokenExists = await contract.isPlayerToken(walletAddress);

      setPlayerExists(exists);
      setPlayerTokenExists(tokenExists);

      if (exists && tokenExists) navigate('/create-battle');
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
        {playerExists && !playerTokenExists && (
          <div className="mb-4 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-center text-sm text-yellow-300">
            Your player is registered but the game token was not created.
            <br />
            Please create your token to continue.
          </div>
        )}

        <CustomInput
          label="Name"
          placeHolder="Enter your player name"
          value={playerName}
          handleValueChange={setPlayerName}
        />

        {!playerExists ? (
          <CustomButton
            title="Register"
            handleClick={handleClick}
            restStyles="mt-6"
          />
        ) : !playerTokenExists ? (
          <CustomButton
            title="Create Token"
            handleClick={handleCreateToken}
            restStyles="mt-6"
          />
        ) : null}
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
