import React from "react";

export function Ligacoes({ nome, telefone, cep, disabled }) {
  // função chamada quando o botão é clicado
  const handleClick = () => {
    // se não houver CEP ou não estivermos no navegador, não faz nada
    if (!cep || typeof window === 'undefined') return;

    // salva os dados no localStorage para a próxima página ler
    window.localStorage.setItem('levaComigoCep', cep);
    window.localStorage.setItem('levaComigoNome', nome);
    window.localStorage.setItem('levaComigoTelefone', telefone);

    // navega para a página de informações
    window.location.href = '/page2';
  };

  return (
    <div className="botao">
      {/* botão desabilitado se algum campo estiver inválido */}
      <button className="botao" disabled={disabled} onClick={handleClick}>
        Enviar
      </button>
    </div>
  );
}
