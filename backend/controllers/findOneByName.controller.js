import Person from "../models/Person.js";

export const findOneByName = async (req, res) => {
    try {
        const { name } = req.params;

        if(!name) {
            return res.status(400).json({ error: "Nome é obrigatório." });
        }

        const person = await Person.findOne({ name });

        if(!person) {
            return res.status(404).json({ error: "Pessoa não encontrada." });
        }

        return res.status(200).json({
            message: "Pessoa encontrada com sucesso.",
            data: person,
        });
    } catch (error) {
        console.error("Erro ao buscar pessoa por nome:", error);
        return res.status(500).json({
            error: "Erro ao buscar pessoa por nome.",
            details: error.message,
        });
    }
}