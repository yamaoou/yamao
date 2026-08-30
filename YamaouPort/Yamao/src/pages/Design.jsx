import { useState } from "react";
import PageLayout from "../components/PageLayout";

function Design() {
  const [imagemAberta, setImagemAberta] = useState(null);

  const imagens = [
    "/images/PortifolioEstudo2.png",
    "/images/angelred.png",
    "/images/PortifolioEstudo3.png"
  ];

  return (
    <PageLayout
      title="DESIGN"
      subtitle="GRAPHIC DESIGN / VISUALS / EXPERIMENTS"
    >

      <div className="gallery">

        {imagens.map((imagem, index) => (
          <img
            key={index}
            src={imagem}
            alt={`Design ${index + 1}`}
            onClick={() => setImagemAberta(imagem)}
          />
        ))}

      </div>


      {/* IMAGEM AMPLIADA */}

      {imagemAberta && (
        <div
          className="lightbox"
          onClick={() => setImagemAberta(null)}
        >

          <button
            className="lightbox-close"
            onClick={() => setImagemAberta(null)}
          >
            ×
          </button>

          <img
            src={imagemAberta}
            alt="Imagem ampliada"
            onClick={(e) => e.stopPropagation()}
          />

        </div>
      )}

    </PageLayout>
  );
}

export default Design;