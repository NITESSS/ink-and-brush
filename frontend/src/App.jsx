import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OpeningAnimation from "./components/OpeningAnimation";
import FeaturedArtworks from "./components/FeaturedArtworks";
import SellArtwork from "./components/SellArtwork";
function App() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {!introComplete && (
        <OpeningAnimation
          onComplete={() => setIntroComplete(true)}
        />
      )}

      <Navbar />

      <Hero introComplete={introComplete} />

      <FeaturedArtworks />
      <SellArtwork />
    </>
  );
}

export default App;