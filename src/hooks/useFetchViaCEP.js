import { useCallback, useState } from 'react';

function useFetchViaCEP() {
  
  // estado que guarda os dados retornados pela API ViaCEP
  const [dados, setDados] = useState(null);

  // estado que indica se a requisição ainda está em andamento
  const [loading, setLoading] = useState(false);

  // estado que guarda a mensagem de erro, se houver
  const [error, setError] = useState(null);
  

  const fetchCep = useCallback(async (cep) => {
    // se não existir CEP, limpa dados e define erro
    if (!cep) {
      setDados(null);
      setError('Informe um CEP válido.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // faz a requisição para a API do ViaCEP
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!response.ok) {
        throw new Error('Erro na requisição.');
      }

      const data = await response.json();
      // se o CEP não existir, a API retorna { erro: true }
      if (data.erro) {
        throw new Error('CEP não encontrado.');
      }

      // armazena os dados de endereço retornados pela API
      setDados(data);
    } catch (err) {
      setDados(null);
      setError(err.message || 'Erro ao buscar CEP.');
    } finally {
      setLoading(false);
    }
  }, []);

  return { dados, loading, error, fetchCep };
}

export default useFetchViaCEP;
