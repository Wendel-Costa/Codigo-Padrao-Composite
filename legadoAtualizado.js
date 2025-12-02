const fs = require("fs");
const rl = require("readline-sync");

const arquivo = "db.json";

class Component {
  operation() {}
  add(component) {}
}

class Leaf extends Component {
  constructor(registro) {
    super();
    this.registro = registro;
  }

  operation() {
    return this.registro;
  }
}

class CompositeGroup extends Component {
  constructor() {
    super();
    this.children = [];
  }

  add(component) {
    this.children.push(component);
  }

  operation() {
    return this.children.map(c => c.operation());
  }
}

const raiz = new CompositeGroup();

if (fs.existsSync(arquivo)) {
  try {
    const conteudo = JSON.parse(fs.readFileSync(arquivo).toString());
    conteudo.forEach(r => raiz.add(new Leaf(r)));
  } catch {
  }
}

function salvar() {
  const dados = raiz.operation();
  try {
    fs.writeFileSync(arquivo, JSON.stringify(dados, null, 4));
  } catch {
  }
}

while (true) {
  console.log("\n=== SISTEMA DE CADASTRO (COMPOSITE) ===");
  console.log("1 - Cadastrar novo");
  console.log("2 - Listar");
  console.log("3 - Sair");

  const opcao = rl.question("Opcao: ");

  if (opcao === "1") {
    const nome = rl.question("Nome: ");
    const idade = rl.question("Idade: ");
    const email = rl.question("Email: ");

    const leaf = new Leaf({ nome, idade, email });
    raiz.add(leaf);
    salvar();

    console.log("\nCadastro salvo!");
  }

  else if (opcao === "2") {
    const lista = raiz.operation();
    if (lista.length === 0) {
      console.log("Nenhum cadastro encontrado.");
    } else {
      lista.forEach((r, i) => {
        console.log(`\nRegistro ${i + 1}`);
        console.log("Nome:", r.nome);
        console.log("Idade:", r.idade);
        console.log("Email:", r.email);
      });
    }
  }

  else if (opcao === "3") {
    break;
  }

  else {
    console.log("Opcao invalida.");
  }
}