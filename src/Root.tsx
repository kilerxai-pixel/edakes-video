import React from "react";
import { Composition } from "remotion";
import { EdakesFilm } from "./EdakesFilm";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="EdakesFilm"
      component={EdakesFilm}
      durationInFrames={115 * 60} // 1:55 (115 seconds) @ 60fps = 6900 frames
      fps={60}
      width={1920}
      height={1080}
    />
  );
};
