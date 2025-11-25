import mongoose from "mongoose";

const connectMongoDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      "MONGODB_URI não foi definido. Configure o .env antes de iniciar o servidor."
    );
  }

  try {
    await mongoose.connect(uri, {
      autoIndex: true,
    });

    mongoose.connection.once("open", () => {
      console.log("MongoDB conectado.");
    });

    mongoose.connection.on("error", (err) => {
      console.error("Erro na conexão com o MongoDB:", err);
    });

    return mongoose.connection;
  } catch (error) {
    console.error("Falha ao conectar ao MongoDB:", error);
    throw error;
  }
};

export default connectMongoDB;
