import Contato from "../model/contato.js";
import type { Request, Response } from "express";
class ContatoController extends Contato {

    static async Contato(req: Request, res: Response): Promise<Response> {
        try {
            const idContato: number = parseInt(req.params.idContato as string);
            const respostaModel = await Contato.buscarContato(idContato);
            const listarContatos: Array<Contato> = await Contato.listarContatos() ?? [];
             return res.status(200).json(listarContatos);
            
        } catch (error) {
             console.error(`Erro ao consultar modelo. ${error}`);
             return res.status(500).json({ mensagem: "Não foi possivel acessar a lista de contatos." });
            
        }
    }


}

export default ContatoController;
