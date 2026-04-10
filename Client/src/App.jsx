import { useEffect, useState } from 'react' // Para gerenciar dados na tela
import axios from 'axios'
import { Car } from 'lucide-react' // Para deixar o visual profissional

import './App.css' // Para o estilo

function App() {
  const [kmAtual, setKmAtual] = useState(0);


  // O "Gatilho" que dispara quando a página abre
  useEffect(() => {
    // Função para buscar dados no Back-end
    const buscarDados = async () => {
      try {
        const resposta = await axios.get('http://localhost:5000/api/veiculo')
        setKmAtual(resposta.data.kmAtual) // Atualiza a tela com o valor do Backend

      } catch (erro) {
        console.error("Erro ao conectar com o servidor:", erro)
      }
    }

    buscarDados()
  }, []) // Esse array vazio [] garante que ele só ligue UMA vez ao carregar



  return (
    <div className="container">
      <h1>Meu Gestor Veicular</h1>
      <Car size={60}></Car>
      <div className="card">
        <h2>Km Atual {/*Vindo do Backend)*/}</h2>
        <p>{kmAtual} km</p>
      </div>
    </div>
  )
}

export default App
