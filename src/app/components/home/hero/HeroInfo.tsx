"use client";

import { useTranslations } from "next-intl";

import { useEggFound } from "@components/common/easterEggsProgress";
import { pixelFont } from "@components/common/pixelFont";

import "./HeroInfo.scss";

const ROWS = ["class", "level", "base", "quest"] as const;

/**
 * Character card over the voxel me, in the same arcade lettering as the
 * "-1 BUG". Hidden until the "Exterminator" egg (BUG_GOAL bugs kicked) is
 * found; it pops in the moment it unlocks and stays on later visits.
 */
export default function HeroInfo() {
  const t = useTranslations("heroNext.info");
  const unlocked = useEggFound("bugs");
  if (!unlocked) return null;

  return (
    <dl className={`hi-rpg ${pixelFont.variable}`}>
      {ROWS.map((k) => (
        <div key={k}>
          <dt>{t(`rpg.${k}`)}</dt>
          <dd>{t(`rpg.${k}Value`)}</dd>
        </div>
      ))}
    </dl>
  );
}
