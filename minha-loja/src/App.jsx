import { useState } from "react";
import CardProduto from "./components/CardProduto.jsx";

export default function App() {

  const [adicionado, setAdicionado] = useState(false);

  return (
    <div
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        background: "#f7f7f7",
        padding: "2rem",
      }}
    >
      <CardProduto
        nome="Fone Bluetooth"
        preco={199.9}
        adicionado={adicionado}
        onAdicionar={() => setAdicionado((s) => !s)}
      />
    </div>
  );
}
