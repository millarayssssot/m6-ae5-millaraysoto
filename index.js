const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

// Middleware para procesar JSON
app.use(express.json());

const DATA_FILE = './data.json';

// Función auxiliar para leer datos 
const readData = () => {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
};

// Función auxiliar para escribir datos 
const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// 1. GET - Obtener todos los registros 
app.get('/productos', (req, res) => {
    const productos = readData();
    res.json(productos);
});

// 2. POST - Crear un nuevo registro 
app.post('/productos', (req, res) => {
    const productos = readData();
    const nuevoProducto = {
        id: productos.length + 1,
        ...req.body
    };
    productos.push(nuevoProducto);
    writeData(productos);
    res.status(201).json(nuevoProducto);
});

// 3. PUT - Actualizar un registro existente 
app.put('/productos/:id', (req, res) => {
    const productos = readData();
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);

    if (index !== -1) {
        productos[index] = { id, ...req.body };
        writeData(productos);
        res.json(productos[index]);
    } else {
        res.status(404).send('Producto no encontrado');
    }
});

// 4. DELETE - Eliminar un registro 
app.delete('/productos/:id', (req, res) => {
    const productos = readData();
    const id = parseInt(req.params.id);
    const nuevosProductos = productos.filter(p => p.id !== id);

    if (productos.length !== nuevosProductos.length) {
        writeData(nuevosProductos);
        res.send(`Producto con id ${id} eliminado correctamente.`);
    } else {
        res.status(404).send('Producto no encontrado');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});