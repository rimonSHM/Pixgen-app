import HeroBanner from "@/components/Banner";
import TopGenerations from "@/components/TopGenerations";
import Image from "next/image";

export default function Home() {
  return (
    <div>
        <HeroBanner></HeroBanner>
        <TopGenerations></TopGenerations>
    </div>
  );
}
