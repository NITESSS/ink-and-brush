import starrynight from "../assets/paintings/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg";
import greatwave from "../assets/paintings/Great_Wave_off_Kanagawa.jpg";
import waterlilies from "../assets/paintings/Claude_monet,_ninfee,_1916.jpg";
import temeraire from "../assets/paintings/Turner_-_The_Fighting_Temeraire.jpg";

const artworks = [
  {
    id: 1,
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    image: starrynight,
    price: 12999,
    category: "Landscape",
    medium: "Oil Painting",
  },
  {
    id: 2,
    title: "The Great Wave",
    artist: "Katsushika Hokusai",
    image: greatwave,
    price: 8499,
    category: "Traditional",
    medium: "Woodblock Print",
  },
  {
    id: 3,
    title: "Water Lilies",
    artist: "Claude Monet",
    image: waterlilies,
    price: 15499,
    category: "Landscape",
    medium: "Oil Painting",
  },
  {
    id: 4,
    title: "The Fighting Temeraire",
    artist: "J. M. W. Turner",
    image: temeraire,
    price: 18999,
    category: "Landscape",
    medium: "Oil Painting",
  },
];

export default artworks;