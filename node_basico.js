// Fundamentos do Node: módulos fs, path e os.
// Rode com: node node_basico.js

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const assert = require("node:assert/strict");

function infoSistema() {
  return {
    plataforma: os.platform(),
    arquitetura: os.arch(),
    pastaDoUsuario: os.homedir(),
    versaoNode: process.version,
  };
}

function escreverELer(conteudo) {
  const arquivo = path.join(os.tmpdir(), "node_basico_teste.txt");
  fs.writeFileSync(arquivo, conteudo, "utf8");
  const lido = fs.readFileSync(arquivo, "utf8");
  const tamanho = fs.statSync(arquivo).size;
  fs.unlinkSync(arquivo); // limpa o temporário
  return { lido, tamanho, existeDepois: fs.existsSync(arquivo) };
}

function exemplosPath() {
  return {
    juntar: path.join("pasta", "subpasta", "arquivo.txt"),
    nome: path.basename("/home/luciano/projetos/node_basico.js"),
    extensao: path.extname("relatorio.pdf"),
    pasta: path.dirname("/home/luciano/projetos/node_basico.js"),
  };
}

console.log("Sistema:", infoSistema());
console.log("Path:", exemplosPath());

const resultado = escreverELer("Olá, Node! Arquivo temporário de teste.\n");
console.log("Arquivo temporário lido:", resultado.lido.trim());
console.log("Tamanho (bytes):", resultado.tamanho);

// Autoteste
assert.equal(resultado.lido, "Olá, Node! Arquivo temporário de teste.\n");
assert.ok(resultado.tamanho > 0);
assert.equal(resultado.existeDepois, false);
assert.equal(exemplosPath().nome, "node_basico.js");
assert.equal(exemplosPath().extensao, ".pdf");
assert.ok(infoSistema().versaoNode.startsWith("v"));
console.log("TESTE OK");
