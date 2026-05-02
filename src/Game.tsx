import { LegacyRef, useEffect, useRef, useState } from 'react';
import kaplay, { KAPLAYCtx } from 'kaplay';
import kaboomGame from './game/board';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from './game/constants';
import GameInterface from './GameInterface';
import styled from 'styled-components';

const GameContainer = styled.div`
  display: flex;
  gap: 80px;
  margin: 40px;
`;

const Game = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [isBattle, setIsBattle] = useState(false);
  const [kInstance, setKInstance] = useState<KAPLAYCtx | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const k = kaplay({
      global: true,
      canvas,
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
    });

    setKInstance(k);
    kaboomGame(k, setIsBattle);
  }, [isGameStarted]);

  return isGameStarted ? (
    <GameContainer>
      <canvas
        ref={canvasRef as LegacyRef<HTMLCanvasElement>}
        width={SCREEN_WIDTH}
        height={SCREEN_HEIGHT}
      />
      <GameInterface k={kInstance} canvasRef={canvasRef} isBattle={isBattle} />
    </GameContainer>
  ) : (
    <button onClick={() => setIsGameStarted(true)}>Start the Game!</button>
  );
};

export default Game;
