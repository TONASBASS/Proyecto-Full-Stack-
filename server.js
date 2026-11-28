import dotenv from "dotenv";
import conectarDB from "./config/DB.js";
import app from "./app.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {

    try {

        await conectarDB();

        app.listen(PORT, () => {
            console.log(`Servidor ejecutándose en el puerto ${PORT}`);
        });

    } catch (error) {

        console.error("Error al iniciar el servidor:", error.message);

    }

};

iniciarServidor();