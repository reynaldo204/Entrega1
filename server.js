const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://127.0.0.1:5500" // o "http://localhost:5500"
}));

let productos = [
  { id: "P001", nombre: "Limon", precio: 2500, stock: 10 },
  { id: "P002", nombre: "Naranjas", precio: 1500, stock: 8 },
  { id: "P003", nombre: "Bananos", precio: 3000, stock: 5 },
  { id: "P004", nombre: "Aguacate", precio: 5000, stock: 50 },
  { id: "P005", nombre: "Peras", precio: 5000, stock: 50 },
  { id: "P006", nombre: "Uvas", precio: 15000, stock: 33 }
];

let ventas = [];

app.get("/api/productos", (req, res) => {
  res.json(productos);
});

app.post("/api/ventas", (req, res) => {
  const venta = req.body;
  let total = 0;

  for (let item of venta.items) {
    const prod = productos.find(p => p.id === item.productoId);

    if (!prod) return res.json({ error: "Producto no existe" });
    if (prod.stock < item.cantidad) return res.json({ error: "Sin Stock" });

    prod.stock -= item.cantidad;
    total += prod.precio * item.cantidad;
  }

  const nuevaVenta = {
    id: "V" + (ventas.length + 1),
    vendedorId: venta.vendedorId,
    clienteId: venta.clienteId,
    items: venta.items,
    total: total
  };

  ventas.push(nuevaVenta);

  res.json({
    mensaje: "Venta registrada",
    venta: nuevaVenta
  });
});

app.listen(3000, () => {
  console.log("API escuchando en puerto 3000");
});
