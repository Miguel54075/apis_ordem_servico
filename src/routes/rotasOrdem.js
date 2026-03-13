import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get('/ordem_servicos', async (req, res) => {
    try {
        const query = `SELECT * FROM ordem_servicos ORDER BY id_ordem`
        const ordens = await BD.query(query);
        res.json(ordens.rows);
    } catch (error) {
        console.error('Erro ao buscar ordens:', error);
        res.status(500).json({ error: 'Erro ao buscar ordens' });
    }
});

router.post('/ordem_servicos', async (req, res) => {
    try {
        const { numero_ordem, titulo, descricao, prioridade, status, data, id_usuario, id_departamentos } = req.body;
        const query = `INSERT INTO ordem_servicos (numero_ordem, titulo, descricao, prioridade, status, data, id_usuario, id_departamentos) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`;
        await BD.query(query, [numero_ordem, titulo, descricao, prioridade, status, data, id_usuario, id_departamentos]);
        res.status(201).json("Ordem de serviço cadastrada com sucesso");
    } catch (error) {
        console.error('Erro ao criar ordem:', error);
        res.status(500).json("Erro interno no servidor");
    }
});

router.put('/ordem_servicos/:id_ordem', async (req, res) => {
    try {
        const { id_ordem } = req.params;
        const { numero_ordem, titulo, descricao, prioridade, status, data, id_usuario, id_departamentos } = req.body;
        const query = `UPDATE ordem_servicos SET numero_ordem = $1, titulo = $2, descricao = $3, prioridade = $4, status = $5, data = $6, id_usuario = $7, id_departamentos = $8 WHERE id_ordem = $9`;
        const result = await BD.query(query, [numero_ordem, titulo, descricao, prioridade, status, data, id_usuario, id_departamentos, id_ordem]);

        if (result.rowCount === 0) {
            return res.status(400).json("Ordem de serviço não encontrada");
        }
        res.status(200).json("Ordem de serviço atualizada com sucesso");
    } catch (error) {
        console.error('Erro ao atualizar ordem:', error);
        res.status(500).json("Erro interno no servidor");
    }
});

export default router;