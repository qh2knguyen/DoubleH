import InteractiveImageBentoGallery from "@/components/BentoGallery"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import { useNavigate } from 'react-router';

// Sample data for the image gallery
const imageItems = [
  {
    id: 1,
    title: "Mountain Vista",
    desc: "Serenity above the clouds.",
    url: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    title: "Coastal Arch",
    desc: "Where the land meets the sea.",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    span: "md:row-span-1",
  },
  {
    id: 3,
    title: "Forest Canopy",
    desc: "Sunlight filtering through leaves.",
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    span: "md:row-span-1",
  },
  {
    id: 4,
    title: "Desert Dunes",
    desc: "Golden sands under the sun.",
    url: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=800&q=80",
    span: "md:row-span-2",
  },
  {
    id: 5,
    title: "City at Night",
    desc: "A vibrant urban landscape.",
    url: "https://images.unsplash.com/photo-1506606401543-2e73709cebb4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q2l0eSUyMGF0JTIwTmlnaHR8ZW58MHx8MHx8fDA%3D?w=800&q=80",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 6,
    title: "Misty Lake",
    desc: "Morning fog over calm waters.",
    url: "https://images.unsplash.com/photo-1634023233766-0c16b151bfb0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWlzdHklMjBMYWtlfGVufDB8fDB8fHww?w=800&q=80",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    id: 7,
    title: "Sunset Beach",
    desc: "Golden hour by the shore.",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80",
    span: "md:row-span-1",
  },
  {
    id: 8,
    title: "Snowy Peaks",
    desc: "Majestic mountains in winter.",
    url: "https://images.unsplash.com/photo-1664414221642-368b22c14de5?w=800&q=80",
    span: "md:row-span-1",
  },
  {
    id: 9,
    title: "Lavender Fields",
    desc: "Endless purple blooms.",
    url: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800&q=80",
    span: "md:row-span-1",
  },
  {
    id: 10,
    title: "Tropical Waterfall",
    desc: "A hidden paradise.",
    url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800&q=80",
    span: "md:row-span-1",
  }
]

const Moments = () => {
  const navigate = useNavigate();
  return (
    <>
      {/* Back Button */}
      <Button onClick={() => navigate('/selecter')} className="fixed top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/30 backdrop-blur-sm hover:bg-white/40 transition-all duration-300 text-rose-600 font-medium shadow-lg group text-sm sm:text-base z-50">
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:-translate-x-1" />
        Back
      </Button>
      <div className="w-full antialiased">
        <InteractiveImageBentoGallery
          imageItems={imageItems}
          title="Curated Moments"
          description="A collection of stunning landscapes. Scroll to explore, click to expand."
        />
      </div>
    </>
  )
};

export default Moments;