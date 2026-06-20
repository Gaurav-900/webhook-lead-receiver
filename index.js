const express = require('express')
const Database = require('better-sqlite3')

const app = express()

const db = Database('leads.db')
const PORT = process.env.PORT || 3000

db.exec(`
    CREATE TABLE if NOT EXISTS leads(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        source TEXT,
        created TEXT DEFAULT CURRENT_TIMESTAMP
    )
`)

app.use(express.json())

app.post('/webhook', (req, res) =>{
    const {name, email, source} = req.body
    if(!name){
        return res.status(400).json({error: "Name required"})
    }
    if(!email){
        return res.status(400).json({error: "email required"})
    }
    try{
        const insert = db.prepare('INSERT INTO leads (name, email, source) VALUES (?,?,?)')
        insert.run(name, email, source)
        console.log('Lead Saved: ', name)
        res.sendStatus(200)
    }catch(err){
        console.error('DB Failed', err.message)
        res.status(500).json({error: 'Database error'})
    }
})

app.get('/leads', (req, res)=>{
    const leads = db.prepare('SELECT * FROM leads').all()
    res.json(leads)
})


app.listen(PORT, () => console.log(`server running on port ${PORT}`))