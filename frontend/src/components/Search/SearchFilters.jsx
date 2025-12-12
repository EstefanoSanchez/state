export default function SearchFilters({
  cuartos,
  baños,
  tipopropiedad,
  precio,
  accion,
}) {
  return (
    <>
      <input
        type="search"
        placeholder="Ingresa una ubicación, ciudad, código postal, etc..."
        ref={searchInputRef}
      />
      <button type="submit">
        {" "}
        {<i className="fa fa-search fa-lg" aria-hidden="true"></i>}
      </button>
      <input
        type="search"
        placeholder="Ingresa una ubicación, ciudad, código postal, etc..."
        ref={cuartosInputRef}
      />
      <input
        type="search"
        placeholder="Ingresa una ubicación, ciudad, código postal, etc..."
        ref={tipoInputRef}
      />
    </>
  );
}
