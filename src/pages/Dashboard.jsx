import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { renderFile } from "../utils/fileUtils";

export default function Dashboard() {
  // ✅ TAB PERSISTANT (ne reset pas au refresh)
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("activeTab") || "users";
  });

  const [users, setUsers] = useState([]);
  const [certificats, setCertificats] = useState([]);

  // sauvegarde tab
  useEffect(() => {
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  // ================= USERS =================
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:3000/users");
      const data = await res.json();
      setUsers(data || []);
    } catch (err) {
      console.log("Erreur users API");
      setUsers([]);
    }
  };

  // ================= CERTIFICATS =================
  const fetchCertificats = async () => {
    try {
      const res = await fetch("http://localhost:3000/certificat");
      const data = await res.json();
      setCertificats(data || []);
    } catch (err) {
      console.log("Erreur certificat API");
      setCertificats([]);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchCertificats();
  }, []);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* SIDEBAR */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* CONTENT */}
      <div style={{ flex: 1, padding: "20px" }}>
        <h1>Dashboard</h1>

        {/* ================= USERS ================= */}
        {activeTab === "users" && (
          <div>
            <h2>👥 Utilisateurs</h2>
            <p>Total: {users.length}</p>

            <table border="1" width="100%" cellPadding="10">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Prénom</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.length > 0 ? (
                  users.map((u) => (
                    <tr key={u.users_id || u.id}>
                      <td>{u.users_id || u.id}</td>
                      <td>{u.nom}</td>
                      <td>{u.prenom}</td>
                      <td>{u.email}</td>

                      <td>
                        <button
                          style={{
                            background: "red",
                            color: "white",
                            border: "none",
                            padding: "5px 10px",
                            cursor: "pointer",
                          }}
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>
                      Aucun utilisateur
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* ================= CERTIFICATS ================= */}
        {activeTab === "certificats" && (
          <div>
            <h2>📄 Certificats</h2>
            <p>Total: {certificats.length}</p>

            <table border="1" width="100%" cellPadding="10">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nom</th>
                  <th>Prénom</th>
                  <th>Téléphone</th>

                  <th>Extrait</th>
                  <th>Recto Parent</th>
                  <th>Verso Parent</th>
                  <th>Recto Pièce</th>
                  <th>Verso Pièce</th>
                  <th>Acte</th>

                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {certificats.length > 0 ? (
                  certificats.map((c) => (
                    <tr key={c.id || c.IDENTIFIANT}>
                      <td>{c.id || c.IDENTIFIANT}</td>
                      <td>{c.nom || c.Nom}</td>
                      <td>{c.prenom || c.Prénom}</td>
                      <td>{c.telephone || c.Téléphone}</td>

                      <td>{renderFile(c.extrait)}</td>
                      <td>{renderFile(c.parent_recto)}</td>
                      <td>{renderFile(c.parent_verso)}</td>
                      <td>{renderFile(c.recto_piece)}</td>
                      <td>{renderFile(c.verso_piece)}</td>
                      <td>{renderFile(c.acte_individuel)}</td>

                      <td>{c.statut || "Inconnu"}</td>

                      <td>
                        <button
                          style={{
                            background: "red",
                            color: "white",
                            border: "none",
                            padding: "5px 10px",
                            cursor: "pointer",
                          }}
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="12" style={{ textAlign: "center" }}>
                      Aucun certificat
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}