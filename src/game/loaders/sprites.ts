import type { GameObj, KAPLAYCtx, SpriteComp } from 'kaplay';
import { Sprites } from '../constants';

const loadSprites = (k: KAPLAYCtx) => {
  k.loadRoot('/squirrel-clash/');
  k.loadSprite(Sprites.VersusOverlay, 'versus-overlay.png');
  k.loadSprite(Sprites.Ground, 'generated/background-pixel-2.png');
  k.loadSprite(Sprites.RedSquirrel, 'generated/red-squirrel.png');
  k.loadSprite(Sprites.GreySquirrel1, 'generated/grey-squirrel-soldier-1.png');
  k.loadSprite(Sprites.GreySquirrel2, 'generated/grey-squirrel-soldier-2.png');
  k.loadSprite(Sprites.BattleBackground, 'generated/battle-background.png');
  k.loadSprite(Sprites.DefeatedBackground, 'defeated-background.png');
  k.loadSprite(Sprites.WinBackground, 'win-background.jpg');
  k.loadSprite(Sprites.Fireball, 'fireball.png');
  k.loadSprite(Sprites.Thunderbolt, 'thunderbolt.png');
  k.loadSprite(Sprites.IceShard, 'ice-shard.png');
  k.loadSprite(Sprites.Earthquake, 'earthquake.png');
  k.loadSprite(Sprites.Heart, 'heart.png');
};

export const getSprite = (obj: GameObj): Sprites => {
  const comp = obj.c('sprite') as SpriteComp | null;
  const id = comp?.sprite;
  if (id) {
    return id as Sprites;
  }
  // Merged game objects may expose sprite on the instance
  const merged = obj.sprite as Sprites;
  if (merged) {
    return merged as Sprites;
  }
  throw new Error('getSprite: object has no sprite component');
};

export default loadSprites;
