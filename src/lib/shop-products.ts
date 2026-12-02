import ubonPowermaxAsset from "@/assets/shop/ubon-powermax-natural.webp.asset.json";
import ubonPowerSliceAsset from "@/assets/shop/ubon-power-slice-natural.webp.asset.json";
import miPowerBankAsset from "@/assets/shop/mi-power-bank-2i-natural.webp.asset.json";
import lapcareTrustAsset from "@/assets/shop/lapcare-trust-natural.webp.asset.json";
import ubonFighterHpAsset from "@/assets/shop/ubon-fighter-hp-natural.webp.asset.json";
import ubonAudioBullAsset from "@/assets/shop/ubon-audio-bull-natural.webp.asset.json";
import ubonFighterSpAsset from "@/assets/shop/ubon-fighter-sp-natural.webp.asset.json";
import oudRockstarAsset from "@/assets/shop/oud-rockstar-natural.webp.asset.json";
import ubonSultaanAsset from "@/assets/shop/ubon-sultaan-natural.webp.asset.json";
import ubonLightupAsset from "@/assets/shop/ubon-lightup-natural.webp.asset.json";
import ubonBoomAsset from "@/assets/shop/ubon-boom-sp44-natural.webp.asset.json";
import blueiPlasmaAsset from "@/assets/shop/bluei-plasma-rocker-natural.webp.asset.json";
import rockMusicAsset from "@/assets/shop/rock-music-rm-natural.webp.asset.json";
import ubonMiniToneAsset from "@/assets/shop/ubon-mini-tone-natural.webp.asset.json";
import oudChampionAsset from "@/assets/shop/oud-champion-natural.webp.asset.json";
import jayballyExtraBassAsset from "@/assets/shop/jaybally-extra-bass-natural.webp.asset.json";
import troopsSoundAsset from "@/assets/shop/troops-sound-natural.webp.asset.json";
import troopsNeoAsset from "@/assets/shop/troops-neo-tp3088-natural.webp.asset.json";
import jblMiniBoostAsset from "@/assets/shop/jbl-mini-boost-natural.webp.asset.json";
import jayballyPortableAsset from "@/assets/shop/jaybally-portable-natural.webp.asset.json";

export type ShopProduct = {
  id: string;
  name: string;
  specs: string;
  price: number;
  image: string;
};

export const SHOP_PRODUCTS: ShopProduct[] = [
  { id: "ubon-powermax", name: "UBON PowerMax PB-X20 20000mAh", specs: "15W · Dual USB · Type-C input", price: 1700, image: ubonPowermaxAsset.url },
  { id: "ubon-power-slice", name: "UBON Power Slice PB-X8 10000mAh", specs: "15W fast charging · LED indicator", price: 1100, image: ubonPowerSliceAsset.url },
  { id: "mi-power-bank-2i", name: "Mi Power Bank 2i 10000mAh", specs: "3.6A fast charging · Dual output", price: 800, image: miPowerBankAsset.url },
  { id: "lapcare-trust", name: "Lapcare Trust I Magnetic Power Bank", specs: "22.5W wired · 15W wireless · MagSafe", price: 2000, image: lapcareTrustAsset.url },
  { id: "ubon-fighter-hp", name: "UBON Fighter HP-40 Wireless Headphones", specs: "BT 5.3 · 40 hours playback · Deep bass", price: 1499, image: ubonFighterHpAsset.url },
  { id: "ubon-audio-bull", name: "UBON Audio Bull 2.0 BT-5750 Headphones", specs: "Built-in mic · TF card · FM radio", price: 999, image: ubonAudioBullAsset.url },
  { id: "ubon-fighter-sp", name: "UBON Fighter SP-48 Soundbar Speaker", specs: "16W · 10 hours · BT 5.3", price: 1200, image: ubonFighterSpAsset.url },
  { id: "oud-rockstar", name: "OUD Rockstar Soundbar with Phone Stand", specs: "10W · BT 5.1 · Mobile holder", price: 700, image: oudRockstarAsset.url },
  { id: "ubon-sultaan", name: "UBON Sultaan SP-72 Wireless Speaker", specs: "10W · RGB lights · 10 hours", price: 900, image: ubonSultaanAsset.url },
  { id: "ubon-lightup", name: "UBON Lightup SP-35 Party Speaker", specs: "8W · RGB lights · Shoulder strap", price: 800, image: ubonLightupAsset.url },
  { id: "ubon-boom-sp44", name: "UBON Boom Series SP-44", specs: "10W · BT 5.3 party speaker", price: 600, image: ubonBoomAsset.url },
  { id: "bluei-plasma-rocker", name: "bluei Plasma Rocker-R19", specs: "Built-in torch · FM · USB", price: 600, image: blueiPlasmaAsset.url },
  { id: "rock-music-rm", name: "Rock Music RM-990 Outdoor Speaker", specs: "Portable outdoor · Rugged build", price: 600, image: rockMusicAsset.url },
  { id: "ubon-mini-tone", name: "UBON Mini Tone SP-20 Speaker", specs: "TWS · TF card · Easy carry handle", price: 400, image: ubonMiniToneAsset.url },
  { id: "oud-champion", name: "OUD Champion Mini Speaker", specs: "6.5W · FM · TWS", price: 400, image: oudChampionAsset.url },
  { id: "jaybally-extra-bass", name: "Jaybally Extra-Bass Cube Speaker", specs: "USB · Micro SD · Extra bass", price: 400, image: jayballyExtraBassAsset.url },
  { id: "troops-sound", name: "Troops Sound Mini Speaker", specs: "Bluetooth · Carry strap", price: 400, image: troopsSoundAsset.url },
  { id: "troops-neo-tp3088", name: "Troops Neo TP-3088", specs: "Radio · USB · Good sound", price: 400, image: troopsNeoAsset.url },
  { id: "jbl-mini-boost", name: "JBL Mini Boost 3D Speaker", specs: "Bluetooth · 8 hours playback", price: 200, image: jblMiniBoostAsset.url },
  { id: "jaybally-portable", name: "Jaybally Portable Mini Speaker", specs: "Compact metal body · Bluetooth", price: 300, image: jayballyPortableAsset.url },
];

export function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
