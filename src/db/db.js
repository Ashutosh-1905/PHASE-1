const { default: mongoose } = require("mongoose");

const connectDb = async () => {
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected successfully.");
        
    }
    catch (err) {
        console.log("database connection error : ", err);
        process.exit(1);
    }
};

module.exports = connectDb;