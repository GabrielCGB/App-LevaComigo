import React, { useEffect, useState } from 'react'
import './index.css';
import useFetchViaCep from '../hooks/useFetchViaCEP';
import { useParams } from 'react-router-dom';

function InfoCep(){

  // hook personalizado que traz dados, loading, error e a função de busca
  
  const { id } = useParams();
  const { dados, loading, error, fetchCep } = useFetchViaCep(id)

  // estado para receber o CEP salvo no localStorage
  const [cep, setCep] = useState(null);

  // estados para receber nome e telefone salvos no localStorage
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");

  // sinaliza quando a leitura do localStorage terminou
  const [cepLoaded, setCepLoaded] = useState(false);
  
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // lê os dados salvos na tela anterior
    const storageCep = window.localStorage.getItem('levaComigoCep');
    const storageNome = window.localStorage.getItem('levaComigoNome') || '';
    const storageTelefone = window.localStorage.getItem('levaComigoTelefone') || '';

    setCep(storageCep);
    setNome(storageNome);
    setTelefone(storageTelefone);
    setCepLoaded(true);
  }, []);

  useEffect(() => {
    // dispara a busca só quando o CEP está disponível
    if (cep) {
      fetchCep(cep);
    }
  }, [cep, fetchCep]);

  // enquanto o CEP não estiver carregado, mostra loader
  if (!cepLoaded) return <div className="loader">Carregando CEP...</div>;

  // se não existir CEP salvo, mostra mensagem de erro
  if (!cep) return <div className="error">Informe um CEP válido.</div>;
  
  // mostra loader enquanto busca os dados
  if (loading) return <div className="loader">Carregando CEP...</div>;
 
  // mostra erro da API se houver
  if (error) return <div className="error">{error}</div>;
  
  // se não houver dados, mantém loader até a busca terminar
  if (!dados) return <div className="loader">Carregando CEP...</div>;

  return (
    <div>
      <h3 className="campos">
        {/* mostra o nome apenas se houver valor salvo */}
        {nome && <p><strong>Nome:</strong> {nome}</p>}
        {/* mostra o telefone apenas se houver valor salvo */}
        {telefone && <p><strong>Telefone:</strong> {telefone}</p>}
        <p><strong>CEP:</strong> {dados.cep}</p>
        <p><strong>Logradouro:</strong> {dados.logradouro}</p>
        <p><strong>Bairro:</strong> {dados.bairro}</p>
        <p><strong>Cidade:</strong> {dados.localidade} / {dados.uf}</p>
      </h3>
    </div>
  );
};

export default InfoCep;