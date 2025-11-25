import "dotenv/config";
import app from "./app.js";
import connectMongoDB from "./database/mongodb.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectMongoDB();
    console.log("Banco de dados conectado.");

    app.listen(PORT, () => {
      console.log(`Servidor ouvindo na porta ${PORT}`);
    });
  } catch (error) {
    console.error("Servidor não iniciado devido a erro na conexão com o banco.");
    process.exit(1);
  }
};

startServer();