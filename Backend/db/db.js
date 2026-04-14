const mongoose = require('mongoose');

const connectToDb = async () => {
    try {
        console.log("👉 URI:", process.env.MONGO_URI); // debug

        await mongoose.connect(process.env.MONGO_URI);

        console.log("✅ MongoDB Connected");
    } catch (err) {
        console.log("❌ DB Error:", err.message);
    }
};

module.exports = connectToDb;