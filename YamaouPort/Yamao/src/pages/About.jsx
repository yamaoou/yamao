import PageLayout from "../components/PageLayout";

function About() {
  return (
    <PageLayout
      title="About"
      subtitle="Sobre mim"
    >

      <div className="gallery">

        <video
          src="/videos/yuck.mp4"
          autoPlay
          loop
          playsInline
        />

      </div>

    </PageLayout>
  );
}

export default About;