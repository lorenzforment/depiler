import Person from "../models/Person.js";

export const findAllPeople = async (req, res) => {
    try {
        const people = await Person.find();

        return res.status(200).json({
            message: "Pessoas encontradas com sucesso.",
            data: people,
        });
    } catch (error) {
        console.error("Erro ao buscar todas as pessoas:", error);
        return res.status(500).json({
            error: "Erro ao buscar todas as pessoas.",
            details: error.message,
        });
    }
}