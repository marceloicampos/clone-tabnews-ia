const nomes = ["Marcelo", "Jacqueline", "Caetano", "Branca", "Francisco"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
