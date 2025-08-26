import express from 'express'

const app = express()
app.use(express.json())

const usuario = []

app.post('/users', (req, res)=>{

    usuario.push(req.body)
    res.status(201).json(req.body)
})

app.get('/users', (req, res)=>{

    res.status(200).json(usuario)
})

/*criação de usuario*/


app.listen(3000)

/* banco de dados mongusdb
usuario: litroleite
senha:CjKZgmVQkgG5YrLZ*/