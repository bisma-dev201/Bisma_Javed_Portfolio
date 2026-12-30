import type { ProjectInput } from "@/lib/projects/types";
import fieldhub from "./fieldhub";
import ats from "./ats";
import wateenAssist from "./wateen-assist";
import nearpeer from "./nearpeer";
import bzuLms from "./bzu-lms";
import dost from "./dost";
import alfalah from "./alfalah";
import wateenDigital from "./wateen-digital";
import econtract from "./econtract";
import aiVision from "./ai-vision";

/** Every project on the site, in display order. */
export const projectList: ProjectInput[] = [
  fieldhub,
  ats,
  wateenAssist,
  nearpeer,
  bzuLms,
  dost,
  alfalah,
  wateenDigital,
  econtract,
  aiVision,
];
