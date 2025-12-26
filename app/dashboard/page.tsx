import { CourseGrid } from "@/components/CourseGrid";
import { WellnessSidebar } from "@/components/WellnessSidebar";

export default function Home() {
  return (
    <div className="flex gap-8 h-full">
      <div className="flex-1 min-w-0">
        <CourseGrid />
      </div>
      <div className="shrink-0">
        <WellnessSidebar />
      </div>
    </div>
  );
}
