import type { FC } from "react";
import { Composition } from "remotion";
import { CompanyProfile, VIDEO } from "./CompanyProfile";

export const RemotionRoot: FC = () => {
  return (
    <Composition
      id="CompanyProfile"
      component={CompanyProfile}
      durationInFrames={VIDEO.duration}
      fps={VIDEO.fps}
      width={VIDEO.width}
      height={VIDEO.height}
    />
  );
};
