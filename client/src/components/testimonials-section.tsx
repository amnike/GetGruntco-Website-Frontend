import { useLanguage } from "@/hooks/use-language";
import jeffClarkeThumb from "@assets/image_1755448821722.png";
import drHarperThumb from "@assets/image_1755448875056.png";
import drWalkerThumb from "@assets/image_1755448922422.png";
import drCathyThumb from "@assets/image_1755448959258.png";

export function TestimonialsSection() {
  const { t } = useLanguage();

  const videoTestimonials = [
    {
      url: "https://ik.imagekit.io/bf59kgqj8/vid1.mp4/ik-video.mp4?updatedAt=1743084550497",
      title: "Jeff Clarke - Executive Director / Advisor",
      thumbnail: jeffClarkeThumb
    },
    {
      url: "https://ik.imagekit.io/bf59kgqj8/Dr%20Harper%20from%20willow%20creek%20dental.mp4",
      title: "Dr. Harper - Willow Creek Dental",
      thumbnail: drHarperThumb
    },
    {
      url: "https://ik.imagekit.io/bf59kgqj8/Dr.%20Walker%20Testimonial%20(online-video-cutter.com).mp4",
      title: "Dr. Walker - Dental Specialist",
      thumbnail: drWalkerThumb
    },
    {
      url: "https://ik.imagekit.io/bf59kgqj8/Testimonial%20video%20rev2.mp4",
      title: "Dr Cathy - Clinical Director, Bridgton Smiles Dental",
      thumbnail: drCathyThumb
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            See what experts are saying about this platform.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videoTestimonials.map((video, index) => (
            <div key={index} className="relative rounded-lg overflow-hidden shadow-lg bg-black">
              <video
                className="w-full h-64 object-cover"
                controls
                preload="metadata"
                poster={video.thumbnail}
              >
                <source src={video.url} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="text-white text-sm font-medium">{video.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}