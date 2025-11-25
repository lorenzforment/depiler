import Person from "../models/Person.js";

export const updatePerson = async (req, res) => {
    try {
        const { id } = req.params;
        const personData = req.body;

        if (!id) {
            return res.status(400).json({ error: "ID é obrigatório." });
        }

      

        const updatedPerson = await Person.findByIdAndUpdate(id, personData, { new: true });
        
        if (!updatedPerson) {
            return res.status(404).json({ error: "Pessoa não encontrada." });
        }

        return res.status(200).json({
            message: "Pessoa atualizada com sucesso.",
            data: updatedPerson,
        });
    } catch (error) {
        console.error("Erro ao atualizar pessoa:", error);
        return res.status(500).json({ 
            error: "Erro ao atualizar pessoa.", 
            details: error.message 
        });
    }
}