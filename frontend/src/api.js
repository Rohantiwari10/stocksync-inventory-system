const API = "http://localhost:5000/products";

export const getProducts = async () => {
  const res = await fetch(API);
  return res.json();
};

export const addProduct = async (product) => {
  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(product)
  });
};

export const deleteProduct = async (id) => {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });
};

export const updateProduct = async (id, quantity) => {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ quantity })
  });
};