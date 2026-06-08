import { useState } from "react";

const DOMAIN = "@empresa.cl";

function validate(nombre, apellido, cargo, correo) {
  if (!nombre || !apellido || !cargo || !correo) return "Todos los campos son obligatorios";
  if (!correo.includes("@")) return "Ingrese un correo válido";
  if (!correo.endsWith(DOMAIN)) return `El correo debe pertenecer al dominio ${DOMAIN}`;
  return null;
}

export default function RegistroColaboradores() {
  const [colaboradores, setColaboradores] = useState([]);
  const [form, setForm] = useState({ nombre: "", apellido: "", cargo: "", correo: "" });
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [busquedaActiva, setBusquedaActiva] = useState(false);
  const [mensajeBusqueda, setMensajeBusqueda] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { nombre, apellido, cargo, correo } = form;
    const err = validate(nombre.trim(), apellido.trim(), cargo.trim(), correo.trim());
    if (err) { setError(err); return; }
    if (colaboradores.find(c => c.correo.toLowerCase() === correo.trim().toLowerCase())) {
      setError("Este usuario ya está registrado");
      return;
    }
    setColaboradores([...colaboradores, { nombre: nombre.trim(), apellido: apellido.trim(), cargo: cargo.trim(), correo: correo.trim() }]);
    setForm({ nombre: "", apellido: "", cargo: "", correo: "" });
    setError("");
    setBusqueda("");
    setBusquedaActiva(false);
    setMensajeBusqueda("");
  };

  const eliminar = (correo) => {
    setColaboradores(colaboradores.filter(c => c.correo !== correo));
    setBusquedaActiva(false);
  };

  const handleBusquedaKey = (e) => {
    if (e.key === "Enter") {
      const texto = busqueda.trim();
      if (!texto) { setBusquedaActiva(false); setMensajeBusqueda(""); return; }
      setBusquedaActiva(true);
      const filtrados = colaboradores.filter(c =>
        c.nombre.toLowerCase().includes(texto.toLowerCase()) ||
        c.cargo.toLowerCase().includes(texto.toLowerCase())
      );
      setMensajeBusqueda(filtrados.length === 0 ? "No se encontraron colaboradores" : "");
    }
  };

  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value);
    if (!e.target.value.trim()) { setBusquedaActiva(false); setMensajeBusqueda(""); }
  };

  const colaboradoresFiltrados = busquedaActiva
    ? colaboradores.filter(c =>
        c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        c.cargo.toLowerCase().includes(busqueda.toLowerCase())
      )
    : [];

  const mostrarTabla = busquedaActiva && colaboradoresFiltrados.length > 0;

  return (
    <div style={styles.page}>
      <main style={styles.main}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.headerAccent} />
          <h1 style={styles.h1}>Registro de Colaboradores</h1>
          <p style={styles.subtitle}>Gestión de personal corporativo</p>
        </header>

        {/* Form */}
        <section style={styles.card}>
          <form onSubmit={handleSubmit} style={styles.form}>
            {[
              { label: "Nombre", name: "nombre", type: "text" },
              { label: "Apellido", name: "apellido", type: "text" },
              { label: "Cargo", name: "cargo", type: "text" },
              { label: "Correo Corporativo", name: "correo", type: "email" },
            ].map(({ label, name, type }) => (
              <div key={name} style={styles.fieldGroup}>
                <label style={styles.label}>{label}</label>
                <input
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  style={styles.input}
                  placeholder={name === "correo" ? `usuario${DOMAIN}` : ""}
                />
              </div>
            ))}
            {error && <p style={styles.error}>{error}</p>}
            <button type="submit" style={styles.btn}>
              <span style={styles.btnIcon}>+</span> Registrar Colaborador
            </button>
          </form>
        </section>

        {/* Search */}
        <section style={styles.searchSection}>
          <h2 style={styles.h2}>Buscar Colaborador</h2>
          <div style={styles.searchWrapper}>
            <span style={styles.searchIcon}>⌕</span>
            <input
              type="text"
              value={busqueda}
              onChange={handleBusquedaChange}
              onKeyDown={handleBusquedaKey}
              placeholder="Nombre o cargo — presiona Enter para buscar"
              style={styles.searchInput}
            />
          </div>
          {mensajeBusqueda && <p style={styles.mensajeBusqueda}>{mensajeBusqueda}</p>}
        </section>

        {/* Results */}
        {mostrarTabla && (
          <section style={styles.tableSection}>
            <h2 style={styles.h2}>
              Resultados
              <span style={styles.badge}>{colaboradoresFiltrados.length}</span>
            </h2>
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    {["Nombre", "Apellido", "Cargo", "Correo", "Acción"].map(col => (
                      <th key={col} style={styles.th}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {colaboradoresFiltrados.map((c, i) => (
                    <tr key={c.correo} style={i % 2 === 0 ? styles.trEven : styles.trOdd}>
                      <td style={styles.td}>{c.nombre}</td>
                      <td style={styles.td}>{c.apellido}</td>
                      <td style={styles.td}>
                        <span style={styles.cargoPill}>{c.cargo}</span>
                      </td>
                      <td style={styles.td}>{c.correo}</td>
                      <td style={styles.td}>
                        <button onClick={() => eliminar(c.correo)} style={styles.deleteBtn}>
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Stats */}
        {colaboradores.length > 0 && (
          <div style={styles.statsBar}>
            <span style={styles.statItem}>
              <span style={styles.statNumber}>{colaboradores.length}</span>
              {colaboradores.length === 1 ? " colaborador registrado" : " colaboradores registrados"}
            </span>
          </div>
        )}
      </main>
    </div>
  );
}

const BLUE = "#1a56db";
const BLUE_DARK = "#1240a8";
const BLUE_LIGHT = "#e8f0fe";

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0f4ff 0%, #fafbff 60%, #eef2fb 100%)",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    padding: "32px 16px 64px",
  },
  main: {
    maxWidth: 860,
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: 28,
  },
  header: {
    position: "relative",
    textAlign: "center",
    paddingBottom: 8,
  },
  headerAccent: {
    width: 56,
    height: 4,
    background: BLUE,
    borderRadius: 2,
    margin: "0 auto 20px",
  },
  h1: {
    margin: 0,
    fontSize: "2.2rem",
    fontWeight: 700,
    color: "#0f1b3d",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    margin: "8px 0 0",
    color: "#6b7a99",
    fontSize: "0.95rem",
    fontFamily: "'Courier New', monospace",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  card: {
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 4px 24px rgba(26,86,219,0.08), 0 1px 4px rgba(0,0,0,0.04)",
    padding: "32px 36px",
    border: "1px solid #e2e8f8",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 14,
  },
  label: {
    fontSize: "0.82rem",
    fontWeight: 700,
    color: "#374151",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    fontFamily: "'Courier New', monospace",
  },
  input: {
    padding: "10px 14px",
    border: "1.5px solid #d1d9f0",
    borderRadius: 8,
    fontSize: "0.97rem",
    fontFamily: "inherit",
    color: "#1a202c",
    background: "#f8faff",
    outline: "none",
    transition: "border-color 0.2s",
  },
  error: {
    color: "#c0392b",
    fontWeight: 700,
    fontSize: "0.88rem",
    textAlign: "center",
    background: "#fff5f5",
    border: "1px solid #fcd5d5",
    borderRadius: 8,
    padding: "8px 12px",
    margin: "4px 0 10px",
  },
  btn: {
    background: BLUE,
    color: "#fff",
    border: "none",
    borderRadius: 10,
    padding: "13px 24px",
    fontSize: "1rem",
    fontWeight: 700,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
    alignSelf: "flex-start",
    letterSpacing: "0.02em",
    transition: "background 0.2s, transform 0.1s",
    fontFamily: "'Courier New', monospace",
  },
  btnIcon: {
    fontSize: "1.3rem",
    lineHeight: 1,
    fontWeight: 300,
  },
  searchSection: {
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 4px 24px rgba(26,86,219,0.06)",
    padding: "28px 36px",
    border: "1px solid #e2e8f8",
  },
  h2: {
    fontSize: "1.2rem",
    fontWeight: 700,
    color: "#0f1b3d",
    margin: "0 0 18px",
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  badge: {
    background: BLUE,
    color: "#fff",
    borderRadius: 20,
    fontSize: "0.78rem",
    fontWeight: 700,
    padding: "2px 10px",
    fontFamily: "'Courier New', monospace",
  },
  searchWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  searchIcon: {
    position: "absolute",
    left: 14,
    fontSize: "1.3rem",
    color: "#8a9bbf",
    pointerEvents: "none",
    fontFamily: "sans-serif",
  },
  searchInput: {
    width: "100%",
    padding: "11px 14px 11px 42px",
    border: "1.5px solid #d1d9f0",
    borderRadius: 10,
    fontSize: "0.97rem",
    fontFamily: "inherit",
    color: "#1a202c",
    background: "#f8faff",
    outline: "none",
    boxSizing: "border-box",
  },
  mensajeBusqueda: {
    color: "#c0392b",
    fontWeight: 700,
    fontSize: "0.9rem",
    marginTop: 12,
    textAlign: "center",
  },
  tableSection: {
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 4px 24px rgba(26,86,219,0.06)",
    padding: "28px 36px",
    border: "1px solid #e2e8f8",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "0.93rem",
  },
  th: {
    background: BLUE,
    color: "#fff",
    padding: "12px 14px",
    textAlign: "left",
    fontFamily: "'Courier New', monospace",
    fontWeight: 700,
    fontSize: "0.8rem",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
  },
  td: {
    padding: "11px 14px",
    color: "#374151",
    borderBottom: "1px solid #edf0f8",
  },
  trEven: { background: "#fff" },
  trOdd: { background: "#f7f9ff" },
  cargoPill: {
    background: BLUE_LIGHT,
    color: BLUE_DARK,
    borderRadius: 20,
    padding: "3px 12px",
    fontSize: "0.82rem",
    fontWeight: 700,
    fontFamily: "'Courier New', monospace",
  },
  deleteBtn: {
    background: "transparent",
    color: "#c0392b",
    border: "1.5px solid #f5c6c6",
    borderRadius: 8,
    padding: "5px 14px",
    fontSize: "0.82rem",
    fontWeight: 700,
    cursor: "pointer",
    transition: "background 0.15s",
    fontFamily: "'Courier New', monospace",
  },
  statsBar: {
    textAlign: "center",
    color: "#8a9bbf",
    fontSize: "0.88rem",
    fontFamily: "'Courier New', monospace",
    letterSpacing: "0.05em",
  },
  statItem: { display: "inline-block" },
  statNumber: {
    fontWeight: 700,
    color: BLUE,
    fontSize: "1.1rem",
    marginRight: 4,
  },
};
