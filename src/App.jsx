import React from 'react';
import { Chart } from "react-google-charts";
import './App.css';

const pieData = [
  ["Atividade", "Horas por Dia"],
  ["Trabalho", 8],
  ["Comer", 2],
  ["Dormir", 7],
  ["Estudar", 3],
  ["Lazer", 4],
];
const pieOptions = {
  title: "Minha Rotina Diária (Pizza)",
  pieHole: 0.4,
};

const barData = [
  ["Cidade", "2020", "2021"],
  ["São Paulo", 8175000, 8008000],
  ["Rio de Janeiro", 3792000, 3694000],
  ["Salvador", 2695000, 2896000],
  ["Brasília", 1526000, 1598000],
];
const barOptions = {
  title: "População das Cidades (Barras)",
  chartArea: { width: "50%" },
  hAxis: {
    title: "População Total",
    minValue: 0,
  },
  vAxis: {
    title: "Cidade",
  },
};

const lineData = [
  ["Ano", "Vendas", "Despesas"],
  ["2021", 1000, 400],
  ["2022", 1170, 460],
  ["2023", 660, 1120],
  ["2024", 1030, 540],
  ["2025", 1350, 600],
];
const lineOptions = {
  title: "Performance da Empresa (Linha)",
  curveType: "function",
  legend: { position: "bottom" },
};

function App() {
  return (
    <div className="App">
      <h1>Dashboard com React e Google Charts</h1>
      
      <div className="charts-container">
        
        <div className="chart-div">
          <Chart
            chartType="PieChart"
            data={pieData}
            options={pieOptions}
            width={"100%"}
            height={"400px"}
          />
        </div>

        <div className="chart-div">
          <Chart
            chartType="BarChart"
            data={barData}
            options={barOptions}
            width={"100%"}
            height={"400px"}
          />
        </div>

        <div className="chart-div">
          <Chart
            chartType="LineChart"
            data={lineData}
            options={lineOptions}
            width={"100%"}
            height={"400px"}
          />
        </div>

      </div>
    </div>
  );
}

export default App;