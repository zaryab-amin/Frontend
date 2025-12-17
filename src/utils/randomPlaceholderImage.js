import PlaceholderImage1 from "../assets/PlaceholdersImages/Placeholder1.png";
import PlaceholderImage2 from "../assets/PlaceholdersImages/Placeholder2.png";
import PlaceholderImage3 from "../assets/PlaceholdersImages/Placeholder3.png";
import PlaceholderImage4 from "../assets/PlaceholdersImages/Placeholder4.png";
import PlaceholderImage5 from "../assets/PlaceholdersImages/Placeholder5.png";
import PlaceholderImage6 from "../assets/PlaceholdersImages/Placeholder6.png";
import PlaceholderImage7 from "../assets/PlaceholdersImages/Placeholder7.png";
import PlaceholderImage8 from "../assets/PlaceholdersImages/Placeholder8.png";

const arrayOfImages = [
  PlaceholderImage1,
  PlaceholderImage2,
  PlaceholderImage3,
  PlaceholderImage4,
  PlaceholderImage5,
  PlaceholderImage6,
  PlaceholderImage7,
  PlaceholderImage8,
];

const arrayOfColors = [
  "#ff8d68",
  "#3c827c",
  "#ffc869",
  "#3683a8",
  "#a485ff",
  "#5dbeff",
  "#3b3b42",
  "#53ecbb",
]

export const getRandomPlaceholderImage = () => {
  const randomIndex = Math.floor(Math.random() * arrayOfImages.length);
  return {
    image: arrayOfImages[randomIndex],
    color: arrayOfColors[randomIndex]
  }
}