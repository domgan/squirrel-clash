import { KAPLAYCtx } from 'kaplay';
import { Sounds } from '../constants';

export const loadSounds = (k: KAPLAYCtx) => {
  k.loadRoot('/squirrel-clash/');
  k.loadSound(Sounds.VivaLaVida, 'music/Viva-la-Vida.mp3');
  k.play(Sounds.VivaLaVida, { loop: true, volume: 0.5 }).speed = 1.5;
};
