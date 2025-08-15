import React, { useState } from "react";

export default function App() {
  const [decimal, setDecimal] = useState("");
  const [infoDecimal, setInfoDecimal] = useState(null);
  const [erro, setErro] = useState("");

  function floatToBinary32(number) {
    const buffer = new ArrayBuffer(4);
    new DataView(buffer).setFloat32(0, number);
    return [...new Uint8Array(buffer)]
      .map((b) => b.toString(2).padStart(8, "0"))
      .join("");
  }

  function getIEEE754Info(number) {
    const bits = floatToBinary32(number);
    const sinal = bits[0];
    const expoenteBin = bits.slice(1, 9); // 8 bits expoente
    let mantissa = bits.slice(9); // 23 bits mantissa
    mantissa = mantissa.padEnd(23, "0");

    const expoenteArmazenado = parseInt(expoenteBin, 2);
    const vies = 127;
    const expoenteReal = expoenteArmazenado - vies;

    // Aqui o que você pediu:  
    // Expoente: exatamente 8 bits  
    // Mantissa: mostrar só os bits significativos, sem zeros extras à direita  
    const mantissaTrimmed = mantissa.replace(/0+$/, "") || "0";

    return {
      sinal,
      expoenteReal,
      vies,
      expoenteBin,
      mantissa: mantissaTrimmed,
      bits,
    };
  }

  const converterDecimal = () => {
    if (!/^[-]?\d+(\.\d+)?$/.test(decimal)) {
      setErro("Digite um número decimal válido.");
      setInfoDecimal(null);
      return;
    }

    const num = Number(decimal);

    if (Number.isInteger(num)) {
      // Inteiro, converte direto
      const bin = num >= 0 ? num.toString(2) : (num >>> 0).toString(2);
      setInfoDecimal({
        binario: bin,
        bits: bin.length,
        sinal: num < 0 ? "Negativo" : "Positivo",
        expoenteBin: null,
        mantissa: null,
        expoenteReal: null,
        vies: null,
      });
      setErro("");
      return;
    }

    const ieee = getIEEE754Info(num);

    setInfoDecimal({
      binario: ieee.bits,
      bits: ieee.bits.length,
      sinal: ieee.sinal === "0" ? "Positivo" : "Negativo",
      expoenteBin: ieee.expoenteBin,
      mantissa: ieee.mantissa,
      expoenteReal: ieee.expoenteReal,
      vies: ieee.vies,
    });
    setErro("");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Conversor Decimal ↔ Binário IEEE 754</h1>

      <div style={styles.inputArea}>
        <input
          type="text"
          value={decimal}
          onChange={(e) => setDecimal(e.target.value)}
          placeholder="Digite um número decimal, ex: 30 ou -2.5"
          style={styles.input}
        />
        <button onClick={converterDecimal} style={styles.button}>
          Converter
        </button>
      </div>

      {erro && <p style={styles.error}>{erro}</p>}

      {infoDecimal && (
        <div style={styles.resultBox}>
          <p>
            <strong>Binário (32 bits):</strong>{" "}
            <code style={styles.codeBlock}>{infoDecimal.binario}</code>
          </p>
          <p>
            <strong>Sinal:</strong> {infoDecimal.sinal}
          </p>

          {infoDecimal.expoenteBin !== null && (
            <>
              <p>
                <strong>Expoente (binário - 8 bits):</strong>{" "}
                <code style={styles.codeBlock}>{infoDecimal.expoenteBin}</code>
              </p>
              <p>
                <strong>Mantissa (bits significativos):</strong>{" "}
                <code style={styles.codeBlock}>{infoDecimal.mantissa}</code>
              </p>
              <p>
                <strong>Expoente (decimal):</strong> {infoDecimal.expoenteReal}
              </p>
              <p>
                <strong>Viés (bias):</strong> {infoDecimal.vies}
              </p>
            </>
          )}
        </div>
      )}

      <section style={styles.material}>
        <h2>Material para Estudo</h2>
        <ul>
          <li>
            <a
              href="https://en.wikipedia.org/wiki/IEEE_754"
              target="_blank"
              rel="noreferrer"
              style={styles.link}
            >
              IEEE 754 - Wikipédia (em inglês)
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/watch?v=zm2MOoA0By0"
              target="_blank"
              rel="noreferrer"
              style={styles.link}
            >
              Vídeo explicativo sobre IEEE 754 (YouTube)
            </a>
          </li>
          <li>
            <a
              href="https://www.tutorialspoint.com/computer_fundamentals/floating_point_representation.htm"
              target="_blank"
              rel="noreferrer"
              style={styles.link}
            >
              Tutorial sobre representação ponto flutuante (TutorialsPoint)
            </a>
          </li>
          <li>
            <a
              href="https://www.khanacademy.org/computing/computer-science/cryptography/number-theory/a/number-bases"
              target="_blank"
              rel="noreferrer"
              style={styles.link}
            >
              Bases numéricas (Khan Academy)
            </a>
          </li>
          <li>
            <a
              href="https://www.ime.usp.br/~pf/algoritmos/ieee754.html"
              target="_blank"
              rel="noreferrer"
              style={styles.link}
            >
              Explicação IEEE 754 em Português (IME-USP)
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 700,
    margin: "40px auto",
    padding: 20,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    color: "#222",
  },
  inputArea: {
    display: "flex",
    justifyContent: "center",
    marginTop: 20,
    gap: 12,
  },
  input: {
    flex: 1,
    padding: "10px 14px",
    fontSize: 18,
    borderRadius: 8,
    border: "1.8px solid #ccc",
    transition: "border-color 0.3s ease",
  },
  button: {
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    borderRadius: 8,
    padding: "10px 20px",
    fontSize: 18,
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  error: {
    marginTop: 12,
    color: "#e53935",
    fontWeight: "bold",
    textAlign: "center",
  },
  resultBox: {
    marginTop: 30,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 3px 6px rgba(0,0,0,0.12)",
  },
  codeBlock: {
    fontFamily: "'Courier New', Courier, monospace",
    backgroundColor: "#eee",
    padding: "2px 8px",
    borderRadius: 6,
  },
  material: {
    marginTop: 40,
    borderTop: "1px solid #ddd",
    paddingTop: 20,
  },
  link: {
    color: "#1976d2",
    textDecoration: "none",
  },
};
