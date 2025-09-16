import React from "react";
import projetoAutomotivo from "../assets/projeto-automotivo.png";
import landingPage from "../assets/landingpage.png";
import labelledouceur from "../assets/labelledouceur.png";

const Projetos = () => {
  return (
    <section id="projetos" className="projetos">
      <h2>Projetos Relevantes</h2>

      {/* Projeto Site Automotivo */}
      <div className="projeto-card">
        <img src={projetoAutomotivo} alt="Projeto Site Automotivo" />
        <h3>Projeto Site Automotivo</h3>
        <p>
          Desenvolvi um site interativo utilizando HTML5, CSS3 e JavaScript para criar uma navegação dinâmica. Usei VS Code, DevTools e Git/GitHub para versionamento.
        </p>
        <a href="https://github.com/stephanycampos/Projeto_Site_Automotivo" target="_blank">
          Ver projeto no GitHub
        </a>
      </div>

      {/* Projeto Landing Page Cartoon Network */}
      <div className="projeto-card">
        <img src={landingPage} alt="Landing Page Cartoon Network" />
        <h3>Landing Page Cartoon Network</h3>
        <p>
          Criação de uma landing page temática de um filme, desenvolvida com HTML, CSS e JavaScript, publicada na Vercel e versionada no GitHub.
        </p>
        <a href="https://github.com/stephanycampos/landing-page-EBAC" target="_blank">
          Ver projeto no GitHub
        </a>
      </div>

      {/* Projeto Loja La Belle Douceur */}
      <div className="projeto-card">
        <img src={labelledouceur} alt="Loja La Belle Douceur" />
        <h3>Loja La Belle Douceur</h3>
        <p>
          Carrossel com áudio automático, formulário de contato completo e interações dinâmicas com JavaScript. Estilização com CSS e HTML, versionamento via GitHub.
        </p>
        <a href="https://github.com/stephanycampos/projeto-loja-de-confeitaria" target="_blank">
          Ver projeto no GitHub
        </a>
      </div>
    </section>
  );
};

export default Projetos;

