import publicadd from "./publicadd.jpg";
import fireworks from "./fireworksadd.png";
export default function Publicity() {
  const redirectToWhatsapp = () => {
    window.open(
      "https://wa.me/593962791904?text=Hola,%20quisiera%20publicar%20mi%20propiedad!",
      "__blank"
    );
  };
  return (
    <div className="publicity">
      <h1>¡Publica tu propiedad ahora!</h1>

      <img src={publicadd} alt="Publicidad"></img>
      <button className="publicity__button" onClick={redirectToWhatsapp}>
        Publicar
      </button>

      <h2>
        <span style={{ color: "#FF8C09" }}>¡Publicidad</span> completamente{" "}
        <div>
          <span style={{ color: "#427F9E", position: "relative" }}>
            Gratuita!
          </span>
        </div>
      </h2>
    </div>
  );
}
