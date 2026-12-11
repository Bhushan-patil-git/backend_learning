import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const buildMongoUri = () => {
    const rawUri = process.env.MONGODB_URI;

    if (!rawUri) {
        throw new Error("MONGODB_URI is missing in .env");
    }

    const uri = new URL(rawUri);

    // Avoid mongodb.net//dbname when MONGODB_URI already ends with /
    if (!uri.pathname || uri.pathname === "/") {
        uri.pathname = `/${DB_NAME}`;
    }

    if (!uri.searchParams.has("retryWrites")) {
        uri.searchParams.set("retryWrites", "true");
    }

    if (!uri.searchParams.has("w")) {
        uri.searchParams.set("w", "majority");
    }

    return uri.toString();
};

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(buildMongoUri());

        console.log(
            `\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`
        );

    } catch (error) {
        console.log("MONGODB connection error:", error.message);

        if (error.code === 8000 || error.codeName === "AtlasError") {
            console.log(
                "Atlas rejected the username/password. Update Database Access credentials in MongoDB Atlas and put the new URI in .env (URL-encode special characters in the password)."
            );
        }

        process.exit(1);
    }
};

export default connectDB;