export default function AboutMe() {
  return (
    <div className="aboutme__container">
      <div className="aboutme__image">
        <img src="monica.jpg" />
      </div>
      <div className="aboutme__right">
        <h1 className="aboutme__title">Bienvenidos</h1>
        <div className="abouteme__separator"></div>
        <p className="aboutme__description">
          Soy Monica Rodriguez, corredora inmobiliaria con mas de una
          <span className="aboutme__description--strong"> decada</span> de
          experiencia en el sector inmobiliario. Mi objetivo es brindar
          <span className="aboutme__description--blue"> la mejor </span> y{" "}
          <span className="aboutme__description--orange">mas rapida</span>{" "}
          experiencia posible en todas mis transacciones inmobiliarias.{" "}
        </p>
        <p className="aboutme__description--lem">
          <span className="aboutme__description--strong">MonState</span> es una
          pagina realizada para facilitar las transacciones inmobiliarias
        </p>
        <div className="abouteme__separator"></div>
        <div className="aboutme__contact">
          <p>
            Contactame,{" "}
            <span className="aboutme__description--blue">publica</span> y{" "}
            <span className="aboutme__description--orange">vende</span> !
          </p>
          <a
            href="https://wa.me/593962791904?text=Hola,%20quisiera%20publicar%20mi%20propiedad!"
            className="aboutme__button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contactar
          </a>
        </div>
      </div>
    </div>
  );
}
