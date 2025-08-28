import express from 'express'

const app=express()
app.use(express.json())
const PORT= 3000
const productosADA = [
    {
        "id":1,
        "producto":"Shampoo",
    },
    {
        "id":2,
        "producto":"Acondicionador",
    },
    {
        "id":3,
        "producto":"Repolarizador",
    },
    {
        "id":4,
        "producto":"Tratamiento",
    },
]

app.get('', (req,res) => {
    res.send("Bienvenidos a la Api de shampoos ADA")
})

app.get('/productos',(req,res) => {
    res.json(productosADA)
})

app.get('/productos/:id',(req,res) => {
    const id = parseInt(req.params.id-1);
    productosADA[id] ? res.json(productosADA[id]) : res.status(404).send("No encontrada")
})

app.post('/productos',(req,res) => {
    if (!req.body) {
        res.status(404).send(req.body)
    } else {
        productosADA.push(req.body)
        res.status(201).send("Tu Producto ha sido creado")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor http://localhost:${PORT}`)
})