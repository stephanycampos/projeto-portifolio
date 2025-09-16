import React from "react";
import avatar from "../assets/fotoperfil.jpg"; // sua foto de perfil

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <h2>Bem-vindo ao meu portfólio!</h2>
      <p>Sou Stephany Campos, desenvolvedora Front-End em formação.</p>
      <img src={avatar} alt="Stephany Campos" className="avatar" />
    </section>
  );
};

export default Hero;
