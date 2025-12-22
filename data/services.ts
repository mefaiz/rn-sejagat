import { ImageSourcePropType } from "react-native";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price: string;
  image: ImageSourcePropType;
}

const SERVICE_IMAGES = [
  require("../assets/images/home1.png"),
  require("../assets/images/home2.png"),
  require("../assets/images/home3.png"),
];

export const HERO_IMAGE = SERVICE_IMAGES[0];

export const SERVICES: ServiceItem[] = [
  {
    id: "1",
    title: "Risus Sit Vitae",
    description: "Lorem velit et integer lorem nascun duis aliquam.",
    price: "200.00 MYR",
    image: SERVICE_IMAGES[0],
  },
  {
    id: "2",
    title: "Risus Sit Vitae",
    description: "Lorem velit et integer lorem nascun duis aliquam.",
    price: "200.00 MYR",
    image: SERVICE_IMAGES[1],
  },
  {
    id: "3",
    title: "Risus Sit Vitae",
    description: "Lorem velit et integer lorem nascun duis aliquam.",
    price: "200.00 MYR",
    image: SERVICE_IMAGES[2],
  },
  {
    id: "4",
    title: "Risus Sit Vitae",
    description: "Lorem velit et integer lorem nascun duis aliquam.",
    price: "200.00 MYR",
    image: SERVICE_IMAGES[0],
  },
  {
    id: "5",
    title: "Risus Sit Vitae",
    description: "Lorem velit et integer lorem nascun duis aliquam.",
    price: "200.00 MYR",
    image: SERVICE_IMAGES[1],
  },
  {
    id: "6",
    title: "Risus Sit Vitae",
    description: "Lorem velit et integer lorem nascun duis aliquam.",
    price: "200.00 MYR",
    image: SERVICE_IMAGES[2],
  },
  {
    id: "7",
    title: "Risus Sit Vitae",
    description: "Lorem velit et integer lorem nascun duis aliquam.",
    price: "200.00 MYR",
    image: SERVICE_IMAGES[0],
  },
  {
    id: "8",
    title: "Risus Sit Vitae",
    description: "Lorem velit et integer lorem nascun duis aliquam.",
    price: "200.00 MYR",
    image: SERVICE_IMAGES[1],
  },
];
