import express from "express";
import ContatoController from "./controller/ContatoController.js";

const  router  = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    mensagem: "aplicação online",
    timeStamp: new Date().toLocaleString("pt-BR")
  });
});

//rotas de contatos

router.get('/api/contato', ContatoController.Contato);
router.get('api/contato/:idContato', ContatoController.Contato);

export default router;








