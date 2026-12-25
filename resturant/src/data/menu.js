import menue2 from "../assets/menue2.webp";
import menue7 from "../assets/menue7.webp";
import menue8 from "../assets/menue8.webp";
import menue3 from "../assets/menue3.webp";
import menue4 from "../assets/menue4.webp";
import menue5 from "../assets/menue5.webp";
import menue6 from "../assets/menue6.webp";
import menue9 from "../assets/menue9.webp";
import menue10 from "../assets/menue10.webp";
import menue11 from "../assets/menue11.webp";
import menue12 from "../assets/menue12.webp";
import menue13 from "../assets/menue13.webp";

const images = {
  menue2,
  menue7,
  menue8,
  menue3,
  menue4,
  menue5,
  menue6,
  menue9,
  menue10,
  menue11,
  menue12,
  menue13,
};

// A menu item stores the name of a bundled image or a full URL. Bundled file
// names change on every build, so their final URL is never saved.
export const getImage = (image) => images[image] || image;

export const defaultMenu = [
  {
    id: "1",
    name: "Gold Steak",
    description: "A premium steak grilled to perfection",
    image: "menue2",
    price: 10.9,
  },
  {
    id: "2",
    name: "Fresh Garden Salad",
    description: "Fresh salad with mixed vegetables beet slices",
    image: "menue7",
    price: 12,
  },
  {
    id: "3",
    name: "Steak Rice Platter",
    description: "Grilled meat with spiced rice and potatoes",
    image: "menue8",
    price: 21,
  },
  {
    id: "4",
    name: "Grilled Salmon Plate",
    description: "Fresh grilled salmon served with vegetables",
    image: "menue3",
    price: 22,
  },
  {
    id: "5",
    name: "Chicken Steak Deluxe",
    description: "Grilled chicken breast with special marinade",
    image: "menue4",
    price: 25,
  },
  {
    id: "6",
    name: "Oriental Mixed Platter",
    description: "Distinctive oriental assortment of rice",
    image: "menue5",
    price: 30,
  },
  {
    id: "7",
    name: "Grilled Eggplant Delight",
    description: "Grilled and stuffed eggplant",
    image: "menue6",
    price: 35,
  },
  {
    id: "8",
    name: "Creamy Fettuccine Alfredo",
    description: "Fettuccine pasta with creamy sauce",
    image: "menue9",
    price: 18,
  },
  {
    id: "9",
    name: "Baked Chicken Steak",
    description: "Chicken breast covered with cheese",
    image: "menue10",
    price: 16,
  },
  {
    id: "10",
    name: "Grilled Chicken Classic",
    description: "Grilled chicken breast and potatoes",
    image: "menue11",
    price: 10,
  },
  {
    id: "11",
    name: "Herb Salmon Plate",
    description: "Grilled salmon with herbs",
    image: "menue12",
    price: 20,
  },
  {
    id: "12",
    name: "Light Veggie Bowl",
    description: "A healthy assortment of vegetables",
    image: "menue13",
    price: 6,
  },
];
