import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get('/departamentos', async (req, res) => {
    try {
        const query = `SELECT * FROM departamentos ORDER BY id_departamentos`
        const departamentos = await BD.query(query);
        res.json(departamentos.rows);
    } catch (error) {
        console.error('Erro ao buscar departamentos:', error);
        res.status(500).json({ error: 'Erro ao buscar departamentos' });
    }
});

router.post('/departamentos', async (req, res) => {
    try {
        const { nome, descricao } = req.body;
        const query = `INSERT INTO departamentos (nome, descricao) VALUES ($1, $2)`;
        await BD.query(query, [nome, descricao]);
        res.status(201).json("Departamento cadastrado com sucesso");
    } catch (error) {
        console.error('Erro ao criar departamento:', error);
        res.status(500).json("Erro interno no servidor");
    }
});

router.put('/departamentos/:id_departamentos', async (req, res) => {
    try {
        const { id_departamentos } = req.params;
        const { nome, descricao } = req.body;
        const query = `UPDATE departamentos SET nome = $1, descricao = $2 WHERE id_departamentos = $3`;
        const result = await BD.query(query, [nome, descricao, id_departamentos]);

        if (result.rowCount === 0) {
            return res.status(400).json("Departamento não encontrado");
        }
        res.status(200).json("Departamento atualizado com sucesso");
    } catch (error) {
        console.error('Erro ao atualizar departamento:', error);
        res.status(500).json("Erro interno no servidor");
    }
});

export default router;