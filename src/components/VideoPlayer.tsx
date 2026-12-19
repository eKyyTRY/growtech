"use client";

import { Player } from "@remotion/player";
import { CompanyProfile, VIDEO } from "../../remotion/CompanyProfile";

export function VideoPlayer() {
  return (
    <Player
      component={CompanyProfile}
      durationInFrames={VIDEO.duration}
      fps={VIDEO.fps}
      compositionWidth={VIDEO.width}
      compositionHeight={VIDEO.height}
      controls
      loop
      initialFrame={30}
      acknowledgeRemotionLicense
      style={{ width: "100%", aspectRatio: "16 / 9" }}
    />
  );
}
