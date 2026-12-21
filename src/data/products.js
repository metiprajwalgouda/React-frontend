import studioWirelessImg from "../Assets/Images/home/studio-wireless.jpg";
import echobudsAirImg from "../Assets/Images/home/echobuds-air.jpg";
import pocketcharge10kImg from "../Assets/Images/home/pocketcharge-10k.jpg";
import voltdock65wImg from "../Assets/Images/home/voltdock-65w.jpg";
import deskHub6in1Img from "../Assets/Images/home/desk-hub-6in1.jpg";
import lumibarDeskLampImg from "../Assets/Images/home/lumibar-desk-lamp.jpg";
import transitTechPouchImg from "../Assets/Images/home/transit-tech-pouch.jpg";
import aerosleeve14Img from "../Assets/Images/home/aerosleeve-14.jpg";

export const CATEGORIES = ["All", "Audio", "Power", "Desk setup", "On the go"];

export const PRODUCTS = [
  {
    id: "studio-wireless",
    category: "Audio",
    name: "Studio Wireless",
    desc: "Wireless headphones",
    price: 1999,
    image: studioWirelessImg,
    alt: "Studio Wireless matte dark-green over-ear headphones",
    specs:
      "Active noise cancellation, 40-hour battery life, USB-C fast charging, memory foam ear cushions.",
  },
  {
    id: "echobuds-air",
    category: "Audio",
    name: "EchoBuds Air",
    desc: "True wireless earbuds",
    price: 1299,
    image: echobudsAirImg,
    alt: "EchoBuds Air matte sage-white true wireless earbuds in open charging case",
    specs:
      "Dual-mic call clarity, 28-hour total playback with pebble case, IPX5 splash resistance.",
  },
  {
    id: "pocketcharge-10k",
    category: "Power",
    name: "PocketCharge 10K",
    desc: "Portable power bank",
    price: 999,
    image: pocketcharge10kImg,
    alt: "PocketCharge 10K cream compact portable power bank with carry loop and USB-C ports",
    specs:
      "10,000mAh capacity, 22.5W USB-C PD output, 4-LED charge indicator, woven carry loop.",
  },
  {
    id: "voltdock-65w",
    category: "Power",
    name: "VoltDock 65W",
    desc: "GaN dual-port fast charger",
    price: 1199,
    image: voltdock65wImg,
    alt: "VoltDock 65W compact matte dark-green dual USB-C GaN wall charger",
    specs:
      "65W GaN fast charging for laptops and phones, dual USB-C ports, compact travel-ready build.",
  },
  {
    id: "desk-hub-6in1",
    category: "Desk setup",
    name: "Desk Hub 6-in-1",
    desc: "USB-C desktop hub",
    price: 1499,
    image: deskHub6in1Img,
    alt: "Desk Hub 6-in-1 space-gray aluminum USB-C multiport desktop hub",
    specs:
      "4K HDMI output, 100W PD pass-through, 2x USB-A 3.0, SD & microSD card slots, braided cable.",
  },
  {
    id: "lumibar-desk-lamp",
    category: "Desk setup",
    name: "LumiBar Desk Lamp",
    desc: "Clip-on monitor light bar",
    price: 1699,
    image: lumibarDeskLampImg,
    alt: "LumiBar Desk Lamp matte charcoal clip-on monitor light bar with warm LED glow",
    specs:
      "Glare-free asymmetric optics, stepless brightness & warm/cool dimmer, USB-C powered.",
  },
  {
    id: "transit-tech-pouch",
    category: "On the go",
    name: "Transit Tech Pouch",
    desc: "Cable and gadget organizer",
    price: 599,
    image: transitTechPouchImg,
    alt: "Transit Tech Pouch olive-green woven zippered organizer holding cables",
    specs:
      "Accordion pockets for chargers, cables, and SD cards, water-repellent woven shell.",
  },
  {
    id: "aerosleeve-14",
    category: "On the go",
    name: 'AeroSleeve 14"',
    desc: "Water-resistant laptop sleeve",
    price: 899,
    image: aerosleeve14Img,
    alt: "AeroSleeve 14 inch olive-green water-resistant woven laptop sleeve",
    specs:
      "Fits 13–14 inch laptops, plush microfiber lining, slim front pocket for cables & notes.",
  },
];
