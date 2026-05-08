import { renderFile } from "../utils/fileUtils.jsx";

export default function CertificatsTable({
  certificats,
}) {
  return (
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

                <td>
                  {renderFile(c.extrait)}
                </td>

                <td>
                  {renderFile(c.parent_recto)}
                </td>

                <td>
                  {renderFile(c.parent_verso)}
                </td>

                <td>
                  {renderFile(c.recto_piece)}
                </td>

                <td>
                  {renderFile(c.verso_piece)}
                </td>

                <td>
                  {renderFile(c.acte_individuel)}
                </td>

                <td>
                  {c.statut || "Inconnu"}
                </td>

                <td>
                  <button
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "8px 12px",
                      cursor: "pointer",
                      borderRadius: "5px",
                    }}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="12"
                style={{ textAlign: "center" }}
              >
                Aucun certificat
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}