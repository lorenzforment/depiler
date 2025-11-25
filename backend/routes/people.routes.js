import { Router } from "express";
import { createPerson } from "../controllers/createPerson.controller.js";
import { deletePerson } from "../controllers/deletePeople.controller.js";
import { findOneByName } from "../controllers/findOneByName.controller.js";
import { findAllPeople } from "../controllers/findAllPeople.controller.js";
import { updatePerson } from "../controllers/updatePerson.controller.js";

const router = Router();

router.post("/", createPerson);
router.get("/", findAllPeople);
router.get("/:name", findOneByName);
router.put("/:id", updatePerson);
router.delete("/:id", deletePerson);

export default router;

