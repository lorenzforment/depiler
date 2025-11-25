import mongoose from "mongoose";

const connectMongoDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      "MONGODB_URI não foi definido. Configure a variável de ambiente MONGODB_URI no Render."
    );
  }

  if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
    throw new Error(
      "MONGODB_URI inválido. A string de conexão deve começar com 'mongodb://' ou 'mongodb+srv://'"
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
