import { Link, Outlet } from "react-router-dom";

import Header from "../Header.jsx";

export default function EventDetails() {
  return (
    <>
      <Outlet />
      <Header>
        <Link to="/events" className="nav-item">
          View all Events
        </Link>
      </Header>
      <article id="event-details">
        <header>
          <h1>Titulo</h1>
          <nav>
            <button>Delete</button>
            <Link to="edit">Edit</Link>
          </nav>
        </header>
        <div id="event-details-content">
          <img src="" alt="" />
          <div id="event-details-info">
            <div>
              <p id="event-details-location">EVENT LOCATION</p>
              <time dateTime={`Todo-DateT$Todo-Time`}>
                CUARTOS | BAÑOS | AREAS
              </time>
            </div>
            <p id="event-details-description">DESCRIPCION</p>
          </div>
        </div>
      </article>
    </>
  );
}
