import { useState } from "react";
import "./App.css";

export default function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState("");
  const [cor, setCor] = useState("");

  const classificarIMC = (valor) => {
    if (valor < 18.5) return "Abaixo do peso";
    if (valor < 25) return "Peso normal";
    if (valor < 30) return "Sobrepeso";
    if (valor < 35) return "Obesidade Grau 1";
    if (valor < 40) return "Obesidade Grau 2";
    return "Obesidade Grau 3";
  };

  const calcularIMC = () => {
    if (!altura || !peso) return;

    const alturaNum = parseFloat(altura);
    const pesoNum = parseFloat(peso);

    const resultado = pesoNum / (alturaNum * alturaNum);
    const imcValor = resultado.toFixed(2);
    const classific = classificarIMC(resultado);

    setImc(imcValor);
    setClassificacao(classific);

  
    if (resultado >= 25) {
      setCor("red");       // sobrepeso + obesidade
    } else if (resultado >= 18.5 && resultado < 25) {
      setCor("green");     // peso normal
    } else {
      setCor("orange");    // abaixo do peso
    }
  };

  const formatarAltura = (value) => {
    let v = value.replace(/\D/g, "");
    if (v.length >= 2) {
      v = v[0] + "." + v.substring(1);
    }
    return v;
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Calculadora de IMC</h1>

        <div className="inputs">
          <input
            type="text"
            placeholder="Altura (ex: 170 → 1.70)"
            value={altura}
            onChange={(e) => setAltura(formatarAltura(e.target.value))}
          />

          <input
            type="number"
            placeholder="Peso (kg)"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
          />
        </div>

        <button onClick={calcularIMC}>Calcular IMC</button>

        {imc && (
          <div className="resultado">
            <h2 style={{ color: cor }}>IMC: {imc}</h2>
            <h3 style={{ color: cor }}>{classificacao}</h3>
          </div>
        )}
      </div>
    </div>
  );
}
