const API = "http://localhost:3000";

// USERS
export const fetchUsers = async () => {
  const res = await fetch(`${API}/users`);
  return await res.json();
};

export const deleteUser = async (id) => {
  await fetch(`${API}/users/${id}`, {
    method: "DELETE",
  });
};

// CERTIFICATS
export const fetchCertificats = async () => {
  const res = await fetch(`${API}/certificat`);
  return await res.json();
};

export const deleteCertificat = async (id) => {
  await fetch(`${API}/certificat/${id}`, {
    method: "DELETE",
  });
};