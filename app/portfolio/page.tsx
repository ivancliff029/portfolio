import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HalfScreen from "@/components/portfolio/HalfScreen";
import ProjectGallery from "@/components/portfolio/ProjectGallery";
import { getProjects } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <div className="site-shell min-h-screen">
      <Navbar />
      <HalfScreen
        backgroundImage="/img/sysadmin.jpg"
        heading="Selected work"
        subheading="A practical selection of websites, business systems, and digital products."
      />
      <ProjectGallery projects={projects} />
      <Footer />
    </div>
  );
}
