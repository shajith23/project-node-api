const mongoose = require('mongoose')

const connectDb = async (url, mode) => {
    try {
        await mongoose.connect(url)
        if(mode === "development") {
            console.log(`local mongodb connected`)
        } else if (mode === "production") {
            console.log(`cloud mongodb connected`)
        } else {
            console.log(`invalid mode`)
        }
    } catch (err) {
        console.error(err.message)
    }
}

module.exports = connectDb