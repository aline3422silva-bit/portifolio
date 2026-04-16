
const projetos = [
  {
    nome: "Plataforma de Acompanhamento Escolar",
    descricao: "Sistema para monitorar o desempenho dos alunos, com relatórios individuais, registro de atividades e evolução pedagógica.",
    link: "#"
  },
  {
    nome: "Agenda Digital do Educador",
    descricao: "Aplicação para organização de tarefas pedagógicas, planejamento de aulas e acompanhamento de compromissos escolares.",
    link: "#"
  },
  {
    nome: "Sistema de Intervenção Pedagógica",
    descricao: "Ferramenta para registrar dificuldades de aprendizagem e aplicar planos de intervenção personalizados para cada aluno.",
    link: "#"
  },
  {
    nome: "Portal de Comunicação Escola-Família",
    descricao: "Plataforma que facilita a comunicação entre professores, equipe pedagógica e responsáveis, com envio de avisos e relatórios.",
    link: "#"
  }

];

const container = document.getElementById("lista-projetos");

function renderizarProjetos() {
  projetos.forEach(projeto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${projeto.nome}</h3>
      <p>${projeto.descricao}</p>
      <a href="${projeto.link}" target="_blank">Ver Projeto</a>
    `;

    container.appendChild(card);
  });
}

renderizarProjetos();
