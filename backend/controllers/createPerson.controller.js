import Person from "../models/Person.js";

export const createPerson = async (req, res) => {
  try {
    const personData = req.body;

    if (!personData || !personData.name) {
      return res.status(400).json({ error: "Nome é obrigatório." });
    }

    const newPerson = new Person(personData);
    const savedPerson = await newPerson.save();

    return res.status(201).json({
      message: "Pessoa cadastrada com sucesso.",
      data: savedPerson,
    });
  } catch (error) {
    console.error("Erro ao cadastrar pessoa:", error);
    return res.status(500).json({
      error: "Erro ao cadastrar pessoa.",
      details: error.message,
    });
  }
};

