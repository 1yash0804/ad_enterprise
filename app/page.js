"use client";

import PillNav from "@/components/PillNav";
import InfiniteMenu from "@/components/InfiniteMenu";
import Silk from "@/components/Silk";

export default function Home() {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Creators", href: "/creators" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
    { label: "Login", href: "/login" }
  ];

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", position: "relative" }}>

      {/* BACKGROUND 3D CANVAS */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Silk 
          speed={5}
          scale={1}
          color="#1a1325"
          noiseIntensity={1.7}
          rotation={0.2}
        />
      </div>

      {/* HEADER NAV ABOVE BACKGROUND */}
      <div style={{ position: "absolute", top: 0, width: "100%", zIndex: 10 }}>
        <PillNav
          logo={"/mnt/data/3df635f5-00cf-4946-a442-98a586dfa3a8.png"}
          items={navItems}
          activeHref="/"
        />
      </div>

      {/* INFINITE 3D SPHERE ABOVE BACKGROUND */}
      <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
        <InfiniteMenu
  items={[
    { image: "https://picsum.photos/400?random=1", title: "Counter", description: "Competitor insights" },
    { image: "https://picsum.photos/400?random=2", title: "Campaign", description: "Create ads instantly" },
    { image: "https://picsum.photos/400?random=3", title: "Creator", description: "Hire creators fast" },
    { image: "https://picsum.photos/400?random=4", title: "Studio", description: "AI video studio" },
    { image: "https://picsum.photos/400?random=5", title: "AI Writer", description: "Scripts, captions, hooks" },
    { image: "https://picsum.photos/400?random=6", title: "Analytics", description: "Track ad performance" }
  ]}
/>

      </div>

    </div>
  );
}
