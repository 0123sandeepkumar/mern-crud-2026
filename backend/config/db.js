const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
    const MAX_RETRIES = 5;
    let retries = 0;

    while (retries < MAX_RETRIES) {
        try {
            const conn = await mongoose.connect(process.env.MONGO_URI, {
                // Mongoose 6+ options are default, but explicit for clarity/legacy checks if needed
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
            });

            logger.info(`MongoDB Connected: ${conn.connection.host}`);
            return; // Connection successful
        } catch (err) {
            retries++;
            logger.error(`MongoDB Connection Attempt ${retries} Failed: ${err.message}`);

            if (retries >= MAX_RETRIES) {
                logger.error('Max retries reached. Exiting...');
                process.exit(1);
            }

            // Wait 2 seconds before retrying
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
};

module.exports = connectDB;
