import { useState } from 'react';
import './App.css';

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const calcularIMC = () => {
    if (!altura || !peso) return;

    const alturaNum = parseFloat(altura);
    const pesoNum = parseFloat(peso);
    const resultado = pesoNum / (alturaNum * alturaNum);

    setImc(resultado.toFixed(2));
    setClassificacao(classificarIMC(resultado));
  };

  const classificarIMC = (valor) => {
    if (valor < 18.5) return 'Abaixo do peso';
    if (valor < 25) return 'Peso normal';
    if (valor < 30) return 'Sobrepeso';
    return 'Obesidade';
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Calculadora de IMC</h1>
      
      <div style={{ margin: '10px' }}>
        <input
          type="number"
          placeholder="Altura (m)"
          value={altura}
          onChange={(e) => { setAltura(e.target.value); calcularIMC(); }}
          style={{ margin: '5px', padding: '5px' }}
        />
        <input
          type="number"
          placeholder="Peso (kg)"
          value={peso}
          onChange={(e) => { setPeso(e.target.value); calcularIMC(); }}
          style={{ margin: '5px', padding: '5px' }}
        />
      </div>

      {imc && (
        <div style={{ marginTop: '20px' }}>
          <h2>IMC: {imc}</h2>
          <h3>Classificação: {classificacao}</h3>
        </div>
      )}
    </div>
  );
}

export default App;
