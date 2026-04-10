import { useState } from 'react' // Para gerenciar dados na tela
import { Car } from 'lucide-react' // Para deixar o visual profissional
import './App.css' // Para o estilo

function App() {
  const [kmAtual, setKmAtual] = useState(45000);

  // Função para aumentar a quilometragem
  const adicionarKm = () => {
    setKmAtual(kmAtual + 10); // Somamos 10 ao valor atual
  };

  return (
    <div className="container">
      <h1>Meu Gestor Veicular</h1>
      
      <div className="card">
        <h2>Km Atual</h2>
        <p>{kmAtual} km</p>
        
        {/* Adicionando o botão de ação */}
        <button onClick={adicionarKm}>
          Rodar +10km
        </button>
      </div>
    </div>
  )
}

export default App
