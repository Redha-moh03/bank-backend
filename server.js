// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const morgan = require('morgan')
const cors = require('cors')
const connectToDB = require('./config/db.js')
const createAdmin = require('./admin.js')


// Routes Import
const authRoutes = require('./routes/auth.routes')
const checkingRoutes = require('./routes/checking.routes.js')
const transferRoutes = require('./routes/transfer.routes.js')
const savingsRoutes = require('./routes/savings.routes.js')
const adminRoutes = require('./routes/admin.routes.js')
const cardsRoutes = require('./routes/cards.routes.js')
const prizeRoutes = require('./routes/prize.routes.js')
const { checkEmail } = require("./helper/sendMail.js")


// Middleware
createAdmin()
app.use(
    cors({
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
    })
);
app.use(express.json())
app.use(morgan('dev'))



// Routes
app.use('/auth', authRoutes)
app.use('/checkings', checkingRoutes)
app.use('/transfers', transferRoutes)
app.use('/savings', savingsRoutes)
app.use('/admins', adminRoutes)
app.use('/cards', cardsRoutes)
app.use('/prizes', prizeRoutes)




// connect to database and listen on Port 3000
async function startServer() {
    const PORT = process.env.PORT || 3000;
    await connectToDB();

    app.listen(PORT, () => {
        console.log(`App is running on port ${PORT}`);
    });
}
startServer();