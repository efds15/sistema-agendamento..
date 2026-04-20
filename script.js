function existe(id) {
  return document.getElementById(id);
}

function valor(id) {
  return document.getElementById(id)?.value;
}

function gerarId() {
  return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

function carregarStorage(chave) {
  const raw = localStorage.getItem(chave);
  return raw ? JSON.parse(raw) : [];
}

function salvarStorage(chave, dados) {
  localStorage.setItem(chave, JSON.stringify(dados));
}

function renderizarLista(lista, elementoId, criarItem) {
  const container = document.getElementById(elementoId);
  container.innerHTML = "";

  if (!lista.length) {
    const vazio = document.createElement("li");
    vazio.textContent = "Nenhum registro encontrado.";
    container.appendChild(vazio);
    return;
  }

  lista.forEach(item => {
    const li = criarItem(item);
    container.appendChild(li);
  });
}

//////////////////// USUÁRIOS ////////////////////
if (existe("cadastroForm")) {
  const storageKey = "usuarios";
  const form = document.getElementById("cadastroForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = valor("usuarioId");
    const nome = valor("nome");
    const cpf = valor("cpf");
    const senha = valor("senha");

    const usuarios = carregarStorage(storageKey);

    if (id) {
      const index = usuarios.findIndex(u => u.id === id);
      if (index >= 0) {
        usuarios[index] = { id, nome, cpf, senha };
      }
    } else {
      usuarios.push({ id: gerarId(), nome, cpf, senha });
    }

    salvarStorage(storageKey, usuarios);
    form.reset();
    carregarUsuarios();
  });

  function carregarUsuarios() {
    const usuarios = carregarStorage(storageKey);

    renderizarLista(usuarios, "listaUsuarios", (u) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div>
          <strong>${u.nome}</strong><br>
          CPF: ${u.cpf}
        </div>
        <div>
          <button type="button" onclick="editarUsuario('${u.id}','${u.nome}','${u.cpf}')">Editar</button>
          <button type="button" onclick="deletarUsuario('${u.id}')">Excluir</button>
        </div>
      `;
      return li;
    });
  }

  window.editarUsuario = (id, nome, cpf) => {
    document.getElementById("usuarioId").value = id;
    document.getElementById("nome").value = nome;
    document.getElementById("cpf").value = cpf;
  };

  window.deletarUsuario = (id) => {
    const usuarios = carregarStorage(storageKey).filter(u => u.id !== id);
    salvarStorage(storageKey, usuarios);
    carregarUsuarios();
  };

  carregarUsuarios();
}

//////////////////// TURMAS ////////////////////
if (existe("formTurma")) {
  const storageKey = "turmas";
  const form = document.getElementById("formTurma");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = valor("turmaId");
    const descricao = valor("nomeTurma");
    const turmas = carregarStorage(storageKey);

    if (id) {
      const index = turmas.findIndex(t => t.id === id);
      if (index >= 0) {
        turmas[index] = { id, descricao };
      }
    } else {
      turmas.push({ id: gerarId(), descricao });
    }

    salvarStorage(storageKey, turmas);
    form.reset();
    carregarTurmas();
  });

  function carregarTurmas() {
    const turmas = carregarStorage(storageKey);

    renderizarLista(turmas, "listaTurmas", (t) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div>${t.descricao}</div>
        <div>
          <button type="button" onclick="editarTurma('${t.id}','${t.descricao}')">Editar</button>
          <button type="button" onclick="deletarTurma('${t.id}')">Excluir</button>
        </div>
      `;
      return li;
    });
  }

  window.editarTurma = (id, nome) => {
    document.getElementById("turmaId").value = id;
    document.getElementById("nomeTurma").value = nome;
  };

  window.deletarTurma = (id) => {
    const turmas = carregarStorage(storageKey).filter(t => t.id !== id);
    salvarStorage(storageKey, turmas);
    carregarTurmas();
  };

  carregarTurmas();
}

//////////////////// AULAS ////////////////////
if (existe("formAula")) {
  const storageKey = "aulas";
  const form = document.getElementById("formAula");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = valor("aulaId");
    const descricao = valor("disciplina");
    const tipo = valor("ambiente");
    const numero = valor("aulaNumero");
    const referencia = valor("equipamentoAula");
    const aulas = carregarStorage(storageKey);

    if (id) {
      const index = aulas.findIndex(a => a.id === id);
      if (index >= 0) {
        aulas[index] = { id, descricao, tipo, numero, referencia };
      }
    } else {
      aulas.push({ id: gerarId(), descricao, tipo, numero, referencia });
    }

    salvarStorage(storageKey, aulas);
    form.reset();
    carregarAulas();
  });

  function carregarAulas() {
    const aulas = carregarStorage(storageKey);

    renderizarLista(aulas, "listaAulas", (a) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div>
          <strong>${a.descricao}</strong><br>
          Aula: ${a.numero} | ${a.tipo}<br>
          Equipamento: ${a.referencia || "-"}
        </div>
        <div>
          <button type="button" onclick="editarAula('${a.id}','${a.descricao}','${a.tipo}','${a.numero}','${a.referencia || ""}')">Editar</button>
          <button type="button" onclick="deletarAula('${a.id}')">Excluir</button>
        </div>
      `;
      return li;
    });
  }

  window.editarAula = (id, desc, tipo, numero, ref) => {
    document.getElementById("aulaId").value = id;
    document.getElementById("disciplina").value = desc;
    document.getElementById("ambiente").value = tipo;
    document.getElementById("aulaNumero").value = numero;
    document.getElementById("equipamentoAula").value = ref;
  };

  window.deletarAula = (id) => {
    const aulas = carregarStorage(storageKey).filter(a => a.id !== id);
    salvarStorage(storageKey, aulas);
    carregarAulas();
  };

  carregarAulas();
}