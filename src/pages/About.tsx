// import SectionHeading from "../components/ui/SectionHeading";
import SpotifyPlayer from "../components/ui/SpotifyPlayer";
import TravelMap from "../components/ui/TravelMap";

export default function About() {
  return (
    <section className="section content-section" id="about">
      <div className="container">
        {/* <SectionHeading eyebrow="A little about me" title="Curiosity drives everything." /> */}
        <p className="section-description">
          Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
        </p>
        <SpotifyPlayer />
        <TravelMap />
      </div>
    </section>
  );
}
