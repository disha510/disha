import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import Bio from "./sections/Bio";
import Timeline from "./sections/Timeline";
import StatsAchievements from "./sections/StatsAchievements";
import Media from "./sections/Media";
import SocialFan from "./sections/SocialFan";
export default function App() {
  return (
    <div className="App">
      <Navbar />
      
      <Home />
      
      <Bio />

      <Timeline />
      <StatsAchievements />
      <Media />
      <SocialFan />
    </div>
  );
}