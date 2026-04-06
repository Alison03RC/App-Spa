import React from "react";
import "./estilos.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ContactInfoCard from "./components/ContactInfoCard";

const contactDetails = [
  {
    iconClass: "fa-solid fa-house-chimney-user fa-3x",
    title: "Ubicación",
    text: "Calle 29 # 17-03 CABA, Argentina",
  },
  {
    iconClass: "fas fa-phone fa-3x",
    title: "Teléfono",
    text: "(54) 123456789",
  },
  {
    iconClass: "fas fa-envelope fa-3x",
    title: "Email",
    text: "spaz@gmail.co",
  },
];

function Contacto() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Formulario enviado");
  };

  return (
    <div>
      <header>
        <Navbar current="contacto" />
      </header>

      <section id="contact-form" className="py-3">
        <div className="container">
          <h1 className="l-heading">
            <span className="text-primary">Contáctanos</span>
          </h1>
          <p>Por favor diligencie el formulario</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre: </label>
              <input
                type="text"
                name="nombre"
                id="nombre"
                placeholder="Ingresa tu nombre"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email: </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Ingresa tu email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="mensaje">Mensaje: </label>
              <textarea name="mensaje" id="mensaje"></textarea>
            </div>

            <button type="submit" className="btn">
              Contactar
            </button>
          </form>
        </div>
      </section>

      <section id="contact-info" className="bg-dark">
        <div className="container">
          {contactDetails.map((detail) => (
            <ContactInfoCard
              key={detail.title}
              iconClass={detail.iconClass}
              title={detail.title}
              text={detail.text}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contacto;
