export default function Header({ children, headerClass }) {
  return (
    <>
      <header className={headerClass}>
        <div id="header-title">
          <h1>
            <a href="/">MonState</a>
          </h1>
        </div>
        <nav>{children} </nav>
      </header>
    </>
  );
}
