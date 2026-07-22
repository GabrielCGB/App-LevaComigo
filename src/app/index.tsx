import { useState } from "react";
import './index.css'
import { Ligacoes } from "../components/ligacao";

function App() {
  // estados para armazenar os valores dos inputs
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cep, setCep] = useState("");

  // validação do nome: conta apenas letras e exige pelo menos 40
  const nomeSomenteLetras = nome.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '');
  const isNomeValido = nomeSomenteLetras.length >= 3;

  // validação do telefone: remove não dígitos e exige 11 números
  const telefoneApenasNumeros = telefone.replace(/\D/g, '');
  const isTelefoneValido = telefoneApenasNumeros.length === 11;

  // validação básica para CEP (apenas presença de valor)
  const isCepPreenchido = cep.trim().length > 0;

  return (
    <h3 className="titulo">Leva Comigo
    
    <div className="campos">
      <label>Nome:</label>
      <input
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      {/* mostra aviso se o nome for curto demais */}
      {!isNomeValido && nome.length > 0 && (
        <p className="error-text">O nome precisa ter pelo menos 40 letras.</p>
      )}

      <label>Telefone:</label>
      <input
        type="text"
        placeholder="(00) 00000-0000"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />
      {/* mostra aviso se o telefone não tiver 11 dígitos */}
      {!isTelefoneValido && telefone.length > 0 && (
        <p className="error-text">O telefone precisa ter 11 dígitos numéricos.</p>
      )}

      <label>Cep:</label>
      <input
        type="text"
        placeholder="00000-000"
        value={cep}
        onChange={(e) => setCep(e.target.value)}
      />
      {/* passa os valores para o botão de envio e desabilita se inválido */}
      <Ligacoes
        nome={nome}
        telefone={telefone}
        cep={cep}
        disabled={!isNomeValido || !isTelefoneValido || !isCepPreenchido}
      />
    </div>
    </h3>
  );
} 

export default App;