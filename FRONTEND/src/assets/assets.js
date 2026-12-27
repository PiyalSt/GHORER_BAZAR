import logo from "./logo.png";
import poster from "./poster.jpg";
import banner_01 from "./banner_01.jpg";
import banner_02 from "./banner_02.png";
import banner_03 from "./banner_03.jpg";
import oil_ghee from "./oil&ghee.png";
import beverages from "./beverages.png";
import dates from "./dates.png";
import floursLentils from "./flours&Lentils.png";
import functional_food from "./functional Food.png";
import gurr from "./Gurr.jpeg";
import honey from "./Honey.png";
import nuts from "./nuts&Seeds.png";
import organic from "./organic.png";
import rice from "./rice.png";
import spices from "./spices.png";
import top_product_01 from "./top_product_01.jpeg"
import top_product_02 from "./top_product_02.jpeg"
import top_product_03 from "./top_product_03.jpeg"
import top_product_04 from "./top_product_04.jpeg"
import brand_01 from "./brand_01.png"
import brand_02 from "./brand_02.png"
import brand_03 from "./brand_03.png"
import brand_04 from "./brand_04.png"
import brand_05 from "./brand_05.png"
import long_poster from "./long_poster.jpeg"

const assets = {
  logo,
  poster,
  banner_01,
  banner_02,
  banner_03,
  top_product_01,
  top_product_02,
  top_product_03,
  top_product_04,
  brand_01,
  long_poster
};

export default assets;

export const featuredCategories = [
  { id: 1, name: "Oil Ghee", image: oil_ghee },
  { id: 2, name: "Beverages", image: beverages },
  { id: 3, name: "Dates", image: dates },
  { id: 4, name: "Flours & Lentils", image: floursLentils },
  { id: 5, name: "Functional Food", image: functional_food },
  { id: 6, name: "Gurr", image: gurr },
  { id: 7, name: "Honey", image: honey },
  { id: 8, name: "Nuts & Seeds", image: nuts },
  { id: 9, name: "Organic", image: organic },
  { id: 10, name: "rice", image: rice },
  { id: 11, name: "spices", image: spices },
];

export const top_product = [
  {id: 1, name: "Deshi Mustard Oil 5 liter", image: top_product_01, oldPrice: 1800, newPrice: 1700},
  {id: 2, name: "Gawa Ghee 1kg", image: top_product_02, oldPrice: 1990, newPrice: 1940},
  {id: 3, name: "Black Seed Honey 1kg", image: top_product_03, oldPrice: 1600, newPrice: 1550},
  {id: 4, name: "Sundarban Honey 1kg", image: top_product_04, oldPrice: 2500, newPrice: 2400},
]


export const brand = [
  {id: 1, image: brand_01},
  {id: 2, image: brand_02},
  {id: 3, image: brand_03},
  {id: 4, image: brand_04},
  {id: 5, image: brand_05},
]