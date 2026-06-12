import { useEffect, useState } from "react";
import api from "../services/api";
import "./Produtos.css";

function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [codigoEditando, setCodigoEditando] = useState(null);

  useEffect(() => {
    listarProdutos();
  }, []);

  async function listarProdutos() {
    const token = localStorage.getItem("token");
    const response = await api.get("/produto", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setProdutos(response.data);
  }

  async function salvarProduto() {
    const token = localStorage.getItem("token");
    if (codigoEditando) {
      await api.put(
        `/produto/${codigoEditando}`,
        { nome, descricao, preco: parseFloat(preco) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCodigoEditando(null);
    } else {
      await api.post(
        "/produto",
        { nome, descricao, preco: parseFloat(preco) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }
    setNome("");
    setDescricao("");
    setPreco("");
    listarProdutos();
  }

  function preencherFormulario(produto) {
    setCodigoEditando(produto.codigo);
    setNome(produto.nome);
    setDescricao(produto.descricao);
    setPreco(produto.preco);
  }

  function cancelarEdicao() {
    setCodigoEditando(null);
    setNome("");
    setDescricao("");
    setPreco("");
  }

  async function excluirProduto(codigo) {
    const token = localStorage.getItem("token");
    await api.delete(`/produto/${codigo}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    listarProdutos();
  }

  return (
    <div className="container">
      <h1>Produtos</h1>
      <div className="formulario">
        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <input
          placeholder="Preço"
          type="number"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
        />
        <button onClick={salvarProduto}>
          {codigoEditando ? "Atualizar" : "Salvar"}
        </button>
        {codigoEditando && (
          <button onClick={cancelarEdicao}>Cancelar</button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((produto) => (
            <tr key={produto.codigo}>
              <td>{produto.nome}</td>
              <td>{produto.descricao}</td>
              <td>R$ {Number(produto.preco).toFixed(2)}</td>
              <td>
                <button onClick={() => preencherFormulario(produto)}>
                  Editar
                </button>
                <button onClick={() => excluirProduto(produto.codigo)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Produtos;