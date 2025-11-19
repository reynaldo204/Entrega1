import requests
import json

API = "http://localhost:3000"

def listar_productos():
    r = requests.get(API + "/api/productos")
    print("PRODUCTOS:")
    print(json.dumps(r.json(), indent=2))

def registrar_venta():
    venta = {
        "vendedorId": "V001",
        "clienteId": "C001",
        "items": [
            {"productoId": "P002", "cantidad": 2}
        ]
    }
    r = requests.post(API + "/api/ventas", json=venta)
    print("VENTA REGISTRADA:")
    print(json.dumps(r.json(), indent=2))

listar_productos()
registrar_venta()
