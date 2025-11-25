import Person from "../models/Person.js";

export const deletePerson = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "ID é obrigatório." });
    }

    const deletedPerson = await Person.findByIdAndDelete(id);

    if (!deletedPerson) {
      return res.status(404).json({ error: "Pessoa não encontrada." });
    }

    return res.status(200).json({
      message: "Pessoa deletada com sucesso.",
      data: deletedPerson,
    });
  } catch (error) {
    console.error("Erro ao deletar pessoa:", error);
    return res.status(500).json({
      error: "Erro ao deletar pessoa.",
      details: error.message,
    });
  }
};

