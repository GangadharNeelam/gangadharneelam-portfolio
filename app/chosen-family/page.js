import { COMMON_MEMORIES_CONTENT } from "./data/siteContent";
import PhotoGalleryClient from "./components/PhotoGalleryClient";
import { OrnamentDivider } from "./components/Ornaments";

export default function ChosenFamilyHomePage() {
  return (
    <div className="cf-container">
      <header className="cf-page-head">
        <h1 className="cf-page-title">{COMMON_MEMORIES_CONTENT.title}</h1>
        <p className="cf-page-subtitle">{COMMON_MEMORIES_CONTENT.subtitle}</p>
        <OrnamentDivider variant="lotus" />
      </header>

      <PhotoGalleryClient
        photos={COMMON_MEMORIES_CONTENT.photos}
        galleryLabel="Common memories of all three"
        columns={2}
      />
    </div>
  );
}
