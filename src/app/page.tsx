import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Rooms } from "@/components/sections/Rooms";
import { Menu } from "@/components/sections/Menu";
import { Offers } from "@/components/sections/Offers";
import { MusicVisualizer } from "@/components/sections/MusicVisualizer";
import { Gallery } from "@/components/sections/Gallery";
import { Events } from "@/components/sections/Events";
import { Reviews } from "@/components/sections/Reviews";
import { Booking } from "@/components/sections/Booking";
import { InstagramFeed } from "@/components/sections/InstagramFeed";
import { TikTokFeed } from "@/components/sections/TikTokFeed";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Rooms />
      <Menu />
      <Offers />
      <MusicVisualizer />
      <Gallery />
      <Events />
      <Reviews />
      <Booking />
      <InstagramFeed />
      <TikTokFeed />
      <FAQ />
      <Contact />
    </>
  );
}
