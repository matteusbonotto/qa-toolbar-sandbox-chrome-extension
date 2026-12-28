// Bootstrap Icons (MIT), imported per-icon as raw SVG so only the ones actually used end up in
// the bundle. `fill="currentColor"` in the source SVGs means these inherit text color via CSS.
import iconArchive from "bootstrap-icons/icons/archive.svg?raw";
import iconMoon from "bootstrap-icons/icons/moon.svg?raw";
import iconCircleHalf from "bootstrap-icons/icons/circle-half.svg?raw";
import iconSearch from "bootstrap-icons/icons/search.svg?raw";
import iconAspectRatio from "bootstrap-icons/icons/aspect-ratio.svg?raw";
import iconAward from "bootstrap-icons/icons/award.svg?raw";
import iconBraces from "bootstrap-icons/icons/braces.svg?raw";
import iconBug from "bootstrap-icons/icons/bug.svg?raw";
import iconCamera from "bootstrap-icons/icons/camera.svg?raw";
import iconCheckSquare from "bootstrap-icons/icons/check-square.svg?raw";
import iconCheck2Circle from "bootstrap-icons/icons/check2-circle.svg?raw";
import iconChevronDown from "bootstrap-icons/icons/chevron-down.svg?raw";
import iconCodeSlash from "bootstrap-icons/icons/code-slash.svg?raw";
import iconCreditCard from "bootstrap-icons/icons/credit-card.svg?raw";
import iconCrosshair from "bootstrap-icons/icons/crosshair.svg?raw";
import iconDashLg from "bootstrap-icons/icons/dash-lg.svg?raw";
import iconDatabase from "bootstrap-icons/icons/database.svg?raw";
import iconDropletHalf from "bootstrap-icons/icons/droplet-half.svg?raw";
import iconEnvelope from "bootstrap-icons/icons/envelope.svg?raw";
import iconEraser from "bootstrap-icons/icons/eraser.svg?raw";
import iconExclamationTriangle from "bootstrap-icons/icons/exclamation-triangle.svg?raw";
import iconFileEarmarkText from "bootstrap-icons/icons/file-earmark-text.svg?raw";
import iconFonts from "bootstrap-icons/icons/fonts.svg?raw";
import iconKey from "bootstrap-icons/icons/key.svg?raw";
import iconKeyboard from "bootstrap-icons/icons/keyboard.svg?raw";
import iconLightningCharge from "bootstrap-icons/icons/lightning-charge.svg?raw";
import iconLink45deg from "bootstrap-icons/icons/link-45deg.svg?raw";
import iconMouse2 from "bootstrap-icons/icons/mouse2.svg?raw";
import iconPauseCircle from "bootstrap-icons/icons/pause-circle.svg?raw";
import iconPuzzle from "bootstrap-icons/icons/puzzle.svg?raw";
import iconRecordCircle from "bootstrap-icons/icons/record-circle.svg?raw";
import iconShare from "bootstrap-icons/icons/share.svg?raw";
import iconShield from "bootstrap-icons/icons/shield.svg?raw";
import iconShieldCheck from "bootstrap-icons/icons/shield-check.svg?raw";
import iconSquare from "bootstrap-icons/icons/square.svg?raw";
import iconStars from "bootstrap-icons/icons/stars.svg?raw";
import iconSunFill from "bootstrap-icons/icons/sun-fill.svg?raw";
import iconCheckLg from "bootstrap-icons/icons/check-lg.svg?raw";
import iconXLg from "bootstrap-icons/icons/x-lg.svg?raw";
import iconSlashCircle from "bootstrap-icons/icons/slash-circle.svg?raw";
import iconTriangle from "bootstrap-icons/icons/triangle.svg?raw";
import iconBoundingBox from "bootstrap-icons/icons/bounding-box.svg?raw";
import iconStopCircle from "bootstrap-icons/icons/stop-circle.svg?raw";
import iconGear from "bootstrap-icons/icons/gear.svg?raw";
import iconRulers from "bootstrap-icons/icons/rulers.svg?raw";
import iconChevronUp from "bootstrap-icons/icons/chevron-up.svg?raw";
import iconLockFill from "bootstrap-icons/icons/lock-fill.svg?raw";
import iconClock from "bootstrap-icons/icons/clock.svg?raw";
import iconPencil from "bootstrap-icons/icons/pencil.svg?raw";
import iconQrCode from "bootstrap-icons/icons/qr-code.svg?raw";
import iconTranslate from "bootstrap-icons/icons/translate.svg?raw";
import iconList from "bootstrap-icons/icons/list.svg?raw";
import iconBullseye from "bootstrap-icons/icons/bullseye.svg?raw";
import iconBinoculars from "bootstrap-icons/icons/binoculars.svg?raw";
import iconGem from "bootstrap-icons/icons/gem.svg?raw";
import iconLifePreserver from "bootstrap-icons/icons/life-preserver.svg?raw";
import iconCompass from "bootstrap-icons/icons/compass.svg?raw";
import iconBrowserChrome from "bootstrap-icons/icons/browser-chrome.svg?raw";
import iconDownload from "bootstrap-icons/icons/download.svg?raw";
import iconTicketPerforated from "bootstrap-icons/icons/ticket-perforated.svg?raw";

const ICONS = {
  archive: iconArchive,
  aspectRatio: iconAspectRatio,
  award: iconAward,
  braces: iconBraces,
  bug: iconBug,
  camera: iconCamera,
  checkSquare: iconCheckSquare,
  check2Circle: iconCheck2Circle,
  chevronDown: iconChevronDown,
  codeSlash: iconCodeSlash,
  creditCard: iconCreditCard,
  crosshair: iconCrosshair,
  dashLg: iconDashLg,
  database: iconDatabase,
  dropletHalf: iconDropletHalf,
  envelope: iconEnvelope,
  eraser: iconEraser,
  exclamationTriangle: iconExclamationTriangle,
  fileEarmarkText: iconFileEarmarkText,
  fonts: iconFonts,
  key: iconKey,
  keyboard: iconKeyboard,
  lightningCharge: iconLightningCharge,
  link45deg: iconLink45deg,
  mouse2: iconMouse2,
  pauseCircle: iconPauseCircle,
  puzzle: iconPuzzle,
  recordCircle: iconRecordCircle,
  share: iconShare,
  shield: iconShield,
  shieldCheck: iconShieldCheck,
  square: iconSquare,
  stars: iconStars,
  sunFill: iconSunFill,
  checkLg: iconCheckLg,
  xLg: iconXLg,
  slashCircle: iconSlashCircle,
  triangle: iconTriangle,
  boundingBox: iconBoundingBox,
  stopCircle: iconStopCircle,
  gear: iconGear,
  rulers: iconRulers,
  chevronUp: iconChevronUp,
  lockFill: iconLockFill,
  clock: iconClock,
  pencil: iconPencil,
  qrCode: iconQrCode,
  translate: iconTranslate,
  list: iconList,
  bullseye: iconBullseye,
  binoculars: iconBinoculars,
  gem: iconGem,
  lifePreserver: iconLifePreserver,
  compass: iconCompass,
  browserChrome: iconBrowserChrome,
  download: iconDownload,
  ticketPerforated: iconTicketPerforated,
  moon: iconMoon,
  circleHalf: iconCircleHalf,
  search: iconSearch,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;
}
