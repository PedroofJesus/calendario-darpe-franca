(function () {
  const diasSemana = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado"
  ];

  const semanas = [
    { numero: 1, label: "1.ª Semana", curto: "1ª" },
    { numero: 2, label: "2.ª Semana", curto: "2ª" },
    { numero: 3, label: "3.ª Semana", curto: "3ª" },
    { numero: 4, label: "4.ª Semana", curto: "4ª" }
  ];

  const localidades = {
    penitenciaria: {
      tipo: "presidio",
      categoria: "Unidade Prisional",
      nome: "Penitenciária de Franca",
      sigla: "Penitenc.",
      periodicidade: "Semanal (todos os domingos)",
      horario: "Não informado no relatório (acesso para credenciados)",
      endereco: "Av. Dr. Sidney Romeu de Andrade, s/n – Bairro City Petrópolis, Franca - SP (Coordenadoria da Região Noroeste)",
      responsavel: "Grupo de irmãos (2025): José Santos Arruda, Djalma Canuto, Theomar Ressurreição, Davi Santos, Helio Martins",
      telefone: "Não informado no relatório",
      escala: [
        { semana: 1, dia: 0 },
        { semana: 2, dia: 0 },
        { semana: 3, dia: 0 },
        { semana: 4, dia: 0 }
      ]
    },
    rosas: {
      tipo: "clinica",
      categoria: "Clínica de Recuperação",
      nome: "Clínica Rosas de Saron – Feminina",
      sigla: "Rosas Saron",
      periodicidade: "1.ª, 2.ª e 3.ª terças-feiras",
      horario: "19:30 (duração: 40 min)",
      endereco: "R. Couto Magalhães, 1001 – Centro, Franca - SP",
      responsavel: "Irmão Jose Arruda",
      telefone: "(16) 99254-1016",
      escala: [
        { semana: 1, dia: 2 },
        { semana: 2, dia: 2 },
        { semana: 3, dia: 2 }
      ]
    },
    vitativa: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Vitativa – Jd. São Vicente de Paula",
      sigla: "Vitativa",
      periodicidade: "Quinzenal (1.ª e 3.ª terças-feiras)",
      horario: "13:30",
      endereco: "Rua Madre Rita, 1110 – Franca/SP",
      responsavel: "Jose Arruda",
      telefone: "(16) 99254-1016",
      escala: [
        { semana: 1, dia: 2 },
        { semana: 3, dia: 2 }
      ]
    },
    exodus: {
      tipo: "clinica",
      categoria: "Clínica de Recuperação",
      nome: "Clínica Terapêutica Exodus",
      sigla: "Exodus",
      periodicidade: "Quinzenal (1.ª e 3.ª quartas-feiras)",
      horario: "19:20 (duração: 1h)",
      endereco: "Rua David de Oliveira, 2371 – Chácara Santo Antônio, Franca - SP",
      responsavel: "Irmão Theomar Ressureição",
      telefone: "(16) 99215-9321",
      escala: [
        { semana: 1, dia: 3 },
        { semana: 3, dia: 3 }
      ]
    },
    vida_reluz: {
      tipo: "clinica",
      categoria: "Clínica de Recuperação",
      nome: "Clínica Vida Reluz",
      sigla: "Vida Reluz",
      periodicidade: "Quinzenal (1.ª e 3.ª quintas-feiras)",
      horario: "19:30 (duração: 1h)",
      endereco: "Condomínio Caminhos de São José – Franca - SP",
      responsavel: "Irmão Ailton Cesar",
      telefone: "(16) 99146-4064",
      escala: [
        { semana: 1, dia: 4 },
        { semana: 3, dia: 4 }
      ]
    },
    dcnovi: {
      tipo: "clinica",
      categoria: "Clínica de Recuperação",
      nome: "Clínica Desafio Cristão Nova Vida (DCNOVI)",
      sigla: "DCNOVI",
      periodicidade: "Quinzenal (1.ª e 3.ª sextas-feiras)",
      horario: "19:30 (duração: 1h)",
      endereco: "Chácara: Rodovia Tancredo Neves, KM 7, s/n – Estrada Franca/Claraval",
      responsavel: "Irmão Jose Arruda",
      telefone: "(16) 99254-1016",
      escala: [
        { semana: 1, dia: 5 },
        { semana: 3, dia: 5 }
      ]
    },
    sobriety: {
      tipo: "clinica",
      categoria: "Clínica de Recuperação",
      nome: "Clínica Terapêutica Sobriety",
      sigla: "Sobriety",
      periodicidade: "Quinzenal (1.ª e 3.ª sextas-feiras)",
      horario: "20:00 (duração: 1h)",
      endereco: "Rod. Pref. Fábio Talarico – São José da Bela Vista - SP",
      responsavel: "Irmão Lucas",
      telefone: "(16) 99418-0873",
      escala: [
        { semana: 1, dia: 5 },
        { semana: 3, dia: 5 }
      ]
    },
    sao_camilo_1: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Casa São Camilo de Lellis (Rua José Frankini)",
      sigla: "São Camilo",
      periodicidade: "Mensal (1.º sábado)",
      horario: "14:00",
      endereco: "Rua Jose Frankini – Franca/SP",
      responsavel: "Davi do Paineiras",
      telefone: "(16) 99372-0140",
      escala: [{ semana: 1, dia: 6 }]
    },
    sao_camilo_2: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Casa São Camilo de Lellis (Rua Luiz Marques)",
      sigla: "São Camilo",
      periodicidade: "Mensal (2.º sábado)",
      horario: "14:00",
      endereco: "Rua Luiz Marques – Franca/SP",
      responsavel: "Djalma",
      telefone: "(16) 99294-4111",
      escala: [{ semana: 2, dia: 6 }]
    },
    sao_camilo_3: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Casa São Camilo de Lellis (Rua Líbano)",
      sigla: "São Camilo",
      periodicidade: "Mensal (3.º sábado)",
      horario: "14:00",
      endereco: "Rua Libano – Franca/SP",
      responsavel: "Djalma",
      telefone: "(16) 99294-4111",
      escala: [{ semana: 3, dia: 6 }]
    },
    pro_vida: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Pro Vida Casa de Repouso",
      sigla: "Pro Vida",
      periodicidade: "Quinzenal (1.º e 3.º sábados)",
      horario: "14:00",
      endereco: "Rua Madre Rita Amada de Jesus, 1215 – São Vicente, Franca/SP",
      responsavel: "Jose Arruda",
      telefone: "(16) 99254-1016",
      escala: [
        { semana: 1, dia: 6 },
        { semana: 3, dia: 6 }
      ]
    },
    lar_patrocinio: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Lar São Vicente de Paula – Patrocínio Paulista",
      sigla: "Patrocínio",
      periodicidade: "Quinzenal (1.º e 3.º sábados — 2x/mês)",
      horario: "Não informado no relatório",
      endereco: "Patrocínio Paulista - SP (endereço completo não informado no relatório)",
      responsavel: "Jose Pessoni",
      telefone: "(16) 98156-3826",
      escala: [
        { semana: 1, dia: 6 },
        { semana: 3, dia: 6 }
      ]
    },
    ana_ester: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Casa de Apoio ao Idoso Irmã Ana Ester",
      sigla: "Ana Ester",
      periodicidade: "Mensal (2.º sábado)",
      horario: "14:30",
      endereco: "Avenida Jaime Tellini, 4567 – Franca/SP",
      responsavel: "Ailton Cesar",
      telefone: "(16) 99146-4064",
      escala: [{ semana: 2, dia: 6 }]
    },
    unique: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Clínica Unique de Repouso",
      sigla: "Unique",
      periodicidade: "Mensal (3.º sábado)",
      horario: "13:00",
      endereco: "Rua Floriano Peixoto, 1484 – Centro, Franca/SP",
      responsavel: "Marciel",
      telefone: "(16) 99251-4012",
      escala: [{ semana: 3, dia: 6 }]
    },
    judas_iscariotes: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Fundação Espírita Judas Iscariotes – Espaço Renascer Unid. 2",
      sigla: "Renascer 2",
      periodicidade: "Mensal (4.º sábado)",
      horario: "14:30",
      endereco: "Rua Gaudêncio Lopez Junior, 1220 – Franca/SP",
      responsavel: "Daniel",
      telefone: "(16) 99234-7773",
      escala: [{ semana: 4, dia: 6 }]
    },
    eliana_justino: {
      tipo: "repouso",
      categoria: "Casa de Repouso de Idosos",
      nome: "Lar de Idosos Eliana Justino",
      periodicidade: "1x por mês",
      horario: "15:00",
      endereco: "Avenida Dr. Paulo Roberto Cavalheiro Coelho, n.º 2483 (perto da Coca-Cola) – Franca/SP",
      responsavel: "Gerci Pires",
      telefone: "(16) 99651-7868",
      escala: []
    },
    santa_casa_franca: {
      tipo: "hospital",
      categoria: "Hospital – Projeto Musical",
      nome: "Santa Casa de Misericórdia de Franca",
      periodicidade: "1x por mês",
      horario: "Não informado no relatório",
      endereco: "Praça D. Pedro II, 1826 – Centro, Franca - SP",
      responsavel: "Não informado no relatório",
      telefone: "Não informado no relatório",
      escala: []
    },
    unimed: {
      tipo: "hospital",
      categoria: "Hospital – Projeto Musical",
      nome: "Unimed – Hospital São Joaquim",
      periodicidade: "1x por mês",
      horario: "Não informado no relatório",
      endereco: "Rua Abílio Coutinho, 331 – São Joaquim, Franca - SP",
      responsavel: "Não informado no relatório",
      telefone: "Não informado no relatório",
      escala: []
    },
    hospital_regional: {
      tipo: "hospital",
      categoria: "Hospital – Projeto Musical",
      nome: "Hospital Regional de Franca",
      periodicidade: "1x por mês",
      horario: "Não informado no relatório",
      endereco: "R. Dr. Fernando Faleiros de Lima, 2233 – Centro, Franca - SP",
      responsavel: "Não informado no relatório",
      telefone: "Não informado no relatório",
      escala: []
    },
    santa_casa_patrocinio: {
      tipo: "hospital",
      categoria: "Hospital – Projeto Musical",
      nome: "Hospital Santa Casa de Patrocínio Paulista",
      periodicidade: "2x por mês",
      horario: "Não informado no relatório",
      endereco: "R. Cônego Peregrino, 1280 – Centro, Patrocínio Paulista - SP, 14415-000",
      responsavel: "Não informado no relatório",
      telefone: "Não informado no relatório",
      escala: []
    }
  };

  let activeFilter = "todos";
  let selectedSlot = { semana: 1, dia: 6 };

  const backdrop = document.getElementById("modalBackdrop");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSchedule = document.getElementById("modalSchedule");
  const modalAddress = document.getElementById("modalAddress");
  const modalMapAction = document.getElementById("modalMapAction");
  const modalResponsible = document.getElementById("modalResponsible");
  const modalPhone = document.getElementById("modalPhone");
  const modalPhoneActions = document.getElementById("modalPhoneActions");
  const closeX = document.getElementById("modalCloseX");
  const closeBtn = document.getElementById("modalCloseBtn");

  function matchesFilter(item) {
    return activeFilter === "todos" || item.tipo === activeFilter;
  }

  function hasKnownSchedule(item) {
    return Boolean(item.horario && !item.horario.toLowerCase().includes("não informado"));
  }

  function createEventElement(id, item, showFullPeriodicity) {
    const div = document.createElement("div");
    div.className = `event ${item.tipo}`;
    div.dataset.id = id;

    const titleSpan = document.createElement("span");
    titleSpan.textContent = item.nome;
    div.appendChild(titleSpan);

    const metaParts = [];
    if (showFullPeriodicity && item.periodicidade) {
      metaParts.push(item.periodicidade);
    } else if (item.periodicidade && item.periodicidade.toLowerCase().includes("quinzenal")) {
      metaParts.push("Quinzenal");
    }

    if (hasKnownSchedule(item)) {
      metaParts.push(item.horario);
    }

    if (metaParts.length > 0) {
      const meta = document.createElement("span");
      meta.className = "event-meta";
      meta.textContent = metaParts.join(" • ");
      div.appendChild(meta);
    }

    div.addEventListener("click", () => openModal(id));
    return div;
  }

  function createUnscheduledCard(id, item) {
    const div = document.createElement("div");
    div.className = `unscheduled-card ${item.tipo}`;
    div.dataset.id = id;

    const title = document.createElement("div");
    title.textContent = item.nome;
    div.appendChild(title);

    const badge = document.createElement("span");
    badge.className = "unscheduled-badge";
    const infoParts = [`${item.periodicidade} • Sem dia fixo`];
    if (hasKnownSchedule(item)) {
      infoParts.push(item.horario);
    }
    badge.textContent = infoParts.join(" • ");
    div.appendChild(badge);

    div.addEventListener("click", () => openModal(id));
    return div;
  }

  function getEventsForSlot(semanaNum, diaIdx) {
    return Object.entries(localidades)
      .filter(([, item]) =>
        matchesFilter(item) &&
        item.escala.some((slot) => slot.semana === semanaNum && slot.dia === diaIdx)
      )
      .map(([id, item]) => ({ id, item }));
  }

  function renderMobileDrawer() {
    const drawer = document.getElementById("wallDayDrawer");
    const semanaObj = semanas.find((s) => s.numero === selectedSlot.semana);
    const nomeDia = diasSemana[selectedSlot.dia];
    const eventos = getEventsForSlot(selectedSlot.semana, selectedSlot.dia);

    drawer.innerHTML = "";

    const header = document.createElement("div");
    header.className = "wall-drawer-header";

    const title = document.createElement("div");
    title.className = "wall-drawer-title";
    title.textContent = `${semanaObj.label} • ${nomeDia}`;

    const sub = document.createElement("div");
    sub.className = "wall-drawer-sub";
    sub.textContent = `${eventos.length} ${eventos.length === 1 ? "atividade" : "atividades"}`;

    header.appendChild(title);
    header.appendChild(sub);
    drawer.appendChild(header);

    if (eventos.length === 0) {
      const empty = document.createElement("div");
      empty.className = "wall-drawer-empty";
      empty.textContent = "Nenhuma atividade para este filtro neste dia.";
      drawer.appendChild(empty);
    } else {
      eventos.forEach(({ id, item }) => {
        drawer.appendChild(createEventElement(id, item, true));
      });
    }
  }

  function renderCalendars() {
    const desktopBody = document.getElementById("desktopCalendarBody");
    const wallGrid = document.getElementById("wallGrid");
    const unscheduledGrid = document.getElementById("unscheduledGrid");

    desktopBody.innerHTML = "";
    wallGrid.innerHTML = "";
    unscheduledGrid.innerHTML = "";

    semanas.forEach((semana) => {
      const tr = document.createElement("tr");
      const weekTd = document.createElement("td");
      weekTd.className = "week-label";
      weekTd.textContent = semana.label;
      tr.appendChild(weekTd);

      diasSemana.forEach((nomeDia, diaIdx) => {
        const eventosDoDia = getEventsForSlot(semana.numero, diaIdx);

        // Célula Desktop
        const td = document.createElement("td");
        if (eventosDoDia.length === 0) {
          const emptyDiv = document.createElement("div");
          emptyDiv.className = "empty-day";
          emptyDiv.textContent = "—";
          td.appendChild(emptyDiv);
        } else {
          eventosDoDia.forEach(({ id, item }) => {
            td.appendChild(createEventElement(id, item, false));
          });
        }
        tr.appendChild(td);

        // Célula Mobile
        const cell = document.createElement("div");
        const isSelected =
          selectedSlot.semana === semana.numero && selectedSlot.dia === diaIdx;

        cell.className = `wall-cell${eventosDoDia.length === 0 ? " empty" : ""}${isSelected ? " selected" : ""}`;
        cell.setAttribute("role", "button");
        cell.setAttribute("tabindex", "0");

        const top = document.createElement("div");
        top.className = "wall-cell-top";
        const tag = document.createElement("span");
        tag.className = "wall-week-tag";
        tag.textContent = semana.curto;
        top.appendChild(tag);
        cell.appendChild(top);

        eventosDoDia.forEach(({ item }) => {
          const pill = document.createElement("div");
          pill.className = `wall-pill ${item.tipo}`;
          pill.textContent = item.sigla || item.nome;
          cell.appendChild(pill);
        });

        cell.addEventListener("click", () => {
          selectedSlot = { semana: semana.numero, dia: diaIdx };
          document.querySelectorAll(".wall-cell.selected").forEach((el) => el.classList.remove("selected"));
          cell.classList.add("selected");
          renderMobileDrawer();
        });

        wallGrid.appendChild(cell);
      });

      desktopBody.appendChild(tr);
    });

    renderMobileDrawer();

    // Localidades sem dia fixado
    const unscheduledItems = Object.entries(localidades).filter(
      ([, item]) => item.escala.length === 0 && matchesFilter(item)
    );

    if (unscheduledItems.length === 0) {
      const msg = document.createElement("div");
      msg.className = "unscheduled-empty";
      msg.textContent = "Nenhuma localidade avulsa nesta categoria.";
      unscheduledGrid.appendChild(msg);
    } else {
      unscheduledItems.forEach(([id, item]) => {
        unscheduledGrid.appendChild(createUnscheduledCard(id, item));
      });
    }
  }

  function openModal(id) {
    const item = localidades[id];
    if (!item) return;

    modalCategory.textContent = item.categoria;
    modalTitle.textContent = item.nome;
    modalSchedule.textContent = `${item.periodicidade} • Horário: ${item.horario}`;
    modalAddress.textContent = item.endereco;
    modalResponsible.textContent = item.responsavel;

    modalMapAction.innerHTML = "";
    if (item.endereco && !item.endereco.toLowerCase().includes("não informado")) {
      const mapLink = document.createElement("a");
      mapLink.className = "action-chip";
      mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.endereco)}`;
      mapLink.target = "_blank";
      mapLink.rel = "noopener noreferrer";
      mapLink.textContent = "Abrir no Google Maps";
      modalMapAction.appendChild(mapLink);
    }

    modalPhoneActions.innerHTML = "";
    if (item.telefone && item.telefone.startsWith("(")) {
      const digits = item.telefone.replace(/\D/g, "");
      modalPhone.textContent = item.telefone;

      const callLink = document.createElement("a");
      callLink.className = "action-chip";
      callLink.href = `tel:+55${digits}`;
      callLink.textContent = "Ligar";

      const waLink = document.createElement("a");
      waLink.className = "action-chip whatsapp";
      waLink.href = `https://wa.me/55${digits}`;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "WhatsApp";

      modalPhoneActions.appendChild(callLink);
      modalPhoneActions.appendChild(waLink);
    } else {
      modalPhone.textContent = item.telefone;
    }

    backdrop.classList.add("open");
  }

  function closeModal() {
    backdrop.classList.remove("open");
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCalendars();
    });
  });

  closeX.addEventListener("click", closeModal);
  closeBtn.addEventListener("click", closeModal);

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && backdrop.classList.contains("open")) {
      closeModal();
    }
  });

  function init() {
    try {
      renderCalendars();
    } catch (err) {
      const banner = document.getElementById("errorBanner");
      banner.style.display = "block";
      banner.textContent =
        "Não foi possível carregar a grade interativa. Verifique os arquivos do projeto.";
      console.error(err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
