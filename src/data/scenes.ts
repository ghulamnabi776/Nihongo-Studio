import animeKonbiniNight from "../assets/images/anime_konbini_night_1796225879563.jpg";
import animeRamenShop from "../assets/images/anime_ramen_shop_1796225879003.jpg";
import animeSchoolCourtyard from "../assets/images/anime_school_courtyard_1796225879648.jpg";
import animeShrineFestival from "../assets/images/anime_shrine_festival_1796225880151.jpg";
import animeStarryObservatory from "../assets/images/anime_starry_observatory_1796225881876.jpg";
import animeTrainCommute from "../assets/images/anime_train_commute_1796225879053.jpg";
import animeKonbiniNightThumb from "../assets/images/thumbs/anime_konbini_night_thumb.jpg";
import animeRamenShopThumb from "../assets/images/thumbs/anime_ramen_shop_thumb.jpg";
import animeSchoolCourtyardThumb from "../assets/images/thumbs/anime_school_courtyard_thumb.jpg";
import animeShrineFestivalThumb from "../assets/images/thumbs/anime_shrine_festival_thumb.jpg";
import animeStarryObservatoryThumb from "../assets/images/thumbs/anime_starry_observatory_thumb.jpg";
import animeTrainCommuteThumb from "../assets/images/thumbs/anime_train_commute_thumb.jpg";
import arashiyamaBambooDawn from "../assets/images/arashiyama_bamboo_dawn.jpg";
import japaneseCastleMist from "../assets/images/japanese_castle_mist_1795724172165.jpg";
import japaneseCulturalBg from "../assets/images/japanese_cultural_bg_1795546516750.jpg";
import kyotoAutumnBridge from "../assets/images/kyoto_autumn_bridge.jpg";
import kyotoLanternAlley from "../assets/images/kyoto_lantern_alley_1795724171815.jpg";
import kyotoMistyToriiCanopy from "../assets/images/kyoto_misty_torii_canopy.jpg";
import kyotoShrineCourtyard from "../assets/images/kyoto_shrine_courtyard.jpg";
import kyotoShrineWaterfall from "../assets/images/kyoto_shrine_waterfall.jpg";
import kyotoUmbrellaRain from "../assets/images/kyoto_umbrella_rain_1795724173409.jpg";
import starryMtFujiNight from "../assets/images/starry_mt_fuji_night_1795724173419.jpg";
import toriiMistLake from "../assets/images/torii_mist_lake_1795724171346.jpg";
import type { AnimeSceneKey, SceneBackdrop } from "../types/studio";

export const SCENE_BACKDROPS: SceneBackdrop[] = [
  {
    id: "kyoto-courtyard",
    num: "01",
    title: "Kyoto Lantern Courtyard",
    subtitle: "Twilight shrine pond & serene evening focus",
    image: kyotoShrineCourtyard,
  },
  {
    id: "kyoto-waterfall",
    num: "02",
    title: "Kyoto Shrine Waterfall",
    subtitle: "Mountain stream, vermilion bridge & flow",
    image: kyotoShrineWaterfall,
  },
  {
    id: "kyoto-canopy",
    num: "03",
    title: "Kyoto Cedar Pagoda",
    subtitle: "Misty cedar sanctuary & timeless clarity",
    image: kyotoMistyToriiCanopy,
  },
  {
    id: "torii-lake",
    num: "04",
    title: "Hakone Torii Mist",
    subtitle: "Calm waters & foundational N5 clarity",
    image: toriiMistLake,
  },
  {
    id: "kyoto-twilight",
    num: "05",
    title: "Kyoto Lantern Dusk",
    subtitle: "Yasaka lanes & everyday expressions",
    image: kyotoLanternAlley,
  },
  {
    id: "himeji-dawn",
    num: "06",
    title: "Himeji Morning Fog",
    subtitle: "Structured verb forms & conditionals",
    image: japaneseCastleMist,
  },
  {
    id: "fuji-starlight",
    num: "07",
    title: "Fuji Milky Way",
    subtitle: "Deep alpine focus for N4 mastery",
    image: starryMtFujiNight,
  },
];

export const ANIME_SCENES: Record<AnimeSceneKey, string> = {
  trainCommute: animeTrainCommute,
  ramenShop: animeRamenShop,
  schoolCourtyard: animeSchoolCourtyard,
  konbiniNight: animeKonbiniNight,
  shrineFestival: animeShrineFestival,
  starryObservatory: animeStarryObservatory,
};

export const ANIME_SCENE_THUMBS: Record<AnimeSceneKey, string> = {
  trainCommute: animeTrainCommuteThumb,
  ramenShop: animeRamenShopThumb,
  schoolCourtyard: animeSchoolCourtyardThumb,
  konbiniNight: animeKonbiniNightThumb,
  shrineFestival: animeShrineFestivalThumb,
  starryObservatory: animeStarryObservatoryThumb,
};

export const SECTION_MEDIA = {
  kyotoCanopy: kyotoMistyToriiCanopy,
  kyotoWaterfall: kyotoShrineWaterfall,
  kyotoCourtyard: kyotoShrineCourtyard,
  toriiMistLake,
  kyotoLanternAlley,
  japaneseCastleMist,
  sakuraPagoda: japaneseCulturalBg,
  kyotoUmbrellaRain,
  starryMtFujiNight,
  arashiyamaBambooDawn,
  kyotoAutumnBridge,
} as const;
