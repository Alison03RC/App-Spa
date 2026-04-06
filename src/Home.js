import React from "react";
import { Link } from "react-router-dom";
import "./estilos.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FeatureCard from "./components/FeatureCard";

const features = [
  {
    iconClass: "fas fa-spa fa-3x",
    title: "Exfoliación e Hidratación",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, iste.",
    className: "bg-gray",
  },
  {
    iconClass: "fa-solid fa-palette fa-3x",
    title: "Maquillaje",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, iste.",
    className: "bg-light",
  },
  {
    iconClass: "fa-solid fa-wand-magic-sparkles fa-3x",
    title: "Rejuvenecimiento Facial",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, iste.",
    className: "bg-primary",
  },
];

function Inicio() {
  return (
    <div>
      <header>
        <Navbar current="inicio" />

        <div id="showcase">
          <div className="container">
            <div className="showcase-content">
              <h1>
                <span className="text-primary">Disfruta</span> tu Estadía
              </h1>
              <p className="lead">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa
                ducimus dolorum sapiente nam, ipsum similique. Dolore
                consectetur sed sint vero?
              </p>
              <Link to="/empresa" className="btn">
                Acerca de Nuestro Spa
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section id="home-info">
        <div className="info-img"></div>
        <div className="info-content">
          <h2>
            <span className="text-primary">La Historia</span> de Nuestro Spa
          </h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea quo eos
            dolores quidem repellendus obcaecati sed veritatis architecto
            deleniti quia quas facilis pariatur accusamus quisquam explicabo
            doloribus inventore libero, magnam amet ex praesentium et
            necessitatibus voluptates! Placeat aliquam dolore dolorem libero
            eaque quo, sapiente ullam illo ut consequuntur blanditiis
            temporibus.
          </p>
          <Link to="/empresa" className="btn btn-primary">
            Leer más
          </Link>
        </div>
      </section>

      <section id="features">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            iconClass={feature.iconClass}
            title={feature.title}
            description={feature.description}
            className={feature.className}
          />
        ))}
      </section>

      <div className="clr"></div>

      <Footer />
    </div>
  );
}

export default Inicio;
