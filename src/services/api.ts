const API_BASE = "http://localhost:5000/api";

export interface Medicine {
  id: number;
  name: string;
  batch?: string;
  expiry: string;
  quantity: number;
  price?: number;
  seller?: string;
  status?: "Normal" | "Expiring Soon" | "Urgent";
}

export interface Order {
  id: number;
  medicineId: number;
  medicineName: string;
  buyer: string;
  seller: string;
  quantity: number;
  total: number;
  status: "Pending" | "Confirmed" | "Delivered";
  date: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: "pharmacy" | "buyer" | "admin";
}

// ---------------- MEDICINES ----------------

export const getMedicines = async (): Promise<Medicine[]> => {
  const res = await fetch(`${API_BASE}/medicines`);
  return res.json();
};

export const addMedicine = async (medicine: any): Promise<Medicine> => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/medicines`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token || "",
    },
    body: JSON.stringify(medicine),
  });

  return res.json();
};

export const updateMedicine = async (id: number, medicine: any) => {
  const res = await fetch(`${API_BASE}/medicines/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(medicine),
  });

  return res.json();
};

export const deleteMedicine = async (id: number) => {
  await fetch(`${API_BASE}/medicines/${id}`, {
    method: "DELETE",
  });
};

// ---------------- ORDERS ----------------

export const getOrders = async (): Promise<Order[]> => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/orders`, {
    headers: {
      Authorization: token || "",
    },
  });

  return res.json();
};

export const placeOrder = async (): Promise<Order> => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: {
      Authorization: token || "",
    },
  });

  return res.json();
};

// ---------------- AUTH ----------------

export const login = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role); // ✅ added

  return data;
};

export const signup = async (
  name: string,
  email: string,
  password: string,
  role: string
) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, password, role }),
  });

  return res.json();
};

// ---------------- CART ----------------

export const addToCart = async (medicineId: number, quantity: number) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/cart`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token || "",
    },
    body: JSON.stringify({ medicineId, quantity }),
  });

  return res.json();
};

export const getCart = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/cart`, {
    headers: {
      Authorization: token || "",
    },
  });

  return res.json();
};