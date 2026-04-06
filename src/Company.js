import React from "react";
import "./estilos.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TestimonialCard from "./components/TestimonialCard";

const testimonials = [
  {
    imageSrc: require("./img/person1.jpg"),
    imageAlt: "Erika",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quibusdam nesciunt modi vitae architecto corrupti expedita consectetur praesentium non adipisci dicta delectus est nemo quis, enim labore? Non voluptatem dolore, placeat error mollitia totam quibusdam dolorem, vel nihil doloribus esse eius.",
  },
  {
    imageSrc: require("./img/person2.jpg"),
    imageAlt: "Johana",
    text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quibusdam nesciunt modi vitae architecto corrupti expedita consectetur praesentium non adipisci dicta delectus est nemo quis, enim labore? Non voluptatem dolore, placeat error mollitia totam quibusdam dolorem, vel nihil doloribus esse eius.",
  },
];

function Empresa() {
  return (
    <div>
      <header>
        <Navbar current="empresa" />
      </header>

      <section id="about-info" className="bg-light py-3">
        <div className="container">
          <div className="info-left">
            <h1 className="l-heading">
              <span className="text-primary">Acerca de</span> SPA Zahara
            </h1>
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Enim
              dolores velit quae, expedita impedit repellat exercitationem
              atque, eligendi corrupti ex tempora eveniet praesentium
              voluptatem, modi quis aut incidunt non consequatur laborum
              placeat. Obcaecati iure odio aut! Quas non eos amet.
            </p>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Assumenda dolorem ut voluptatibus quasi, animi repellendus culpa
              facilis rerum magnam iusto!
            </p>
          </div>
          <div className="info-right">
            <img src={require("./img/masaje1.jpg")} alt="masaje" />
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-primary">
        <div className="container">
          <h2 className="l-heading">Testimonios</h2>
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.imageAlt}
              imageSrc={testimonial.imageSrc}
              imageAlt={testimonial.imageAlt}
              text={testimonial.text}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Empresa;
