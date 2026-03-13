import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get('/usuarios', async (req, res) => {
    try {
        const query = `SELECT * FROM usuarios ORDER BY id_usuario`
        const usuarios = await BD.query(query);
        res.json(usuarios.rows);
    } catch (error) {
        console.error('Erro ao buscar usuários:', error);
        res.status(500).json({ error: 'Erro ao buscar usuários' });
    }
});

// router.post('/usuarios', async (req, res) => {
//     const { nome, email, senha } = req.body;
//     try {
//         const query = `INSERT INTO usuarios (nome, email, senha) VALUES (${nome}, ${email}, ${senha})`;

//         await BD.query(query);
//         res.status(201).json({ message: 'Usuário inserido com sucesso!' });
//     } catch (error) {
//         console.error('Erro ao cadastrar usuário:', error);
//         res.status(500).json({ error: 'Erro ao cadastrar usuário' });
//     }
// });

router.post('/usuarios', async (req, res) => {
    const { nome, email, senha } = req.body;
    try {
        const comando = `INSERT INTO USUARIOS(nome, email, senha) VALUES ($1, $2, $3)`;
        const valores = [nome, email, senha];

        await BD.query(comando, valores);

        res.status(201).json("Usuário cadastrado com sucesso");
    } catch (error) {
        console.error('Erro ao cadastrar usuário:', error);
        res.status(500).json("Erro interno no servidor");
    }
})

router.put('/usuarios/:id_usuario', async (req, res) => {
    const { id_usuario } = req.params;
    const { nome, email, senha } = req.body;
    try {
        const verificarUsuario = await BD.query(`SELECT * FROM usuarios 
            WHERE id_usuario = $1`, [id_usuario]);

        if (verificarUsuario.rows.length === 0) {
            return res.status(400).json("Usuário não encontrado");
        }

        const query = `UPDATE usuarios SET nome = $1, email = $2, senha = $3 WHERE id_usuario = $4`;
        await BD.query(query, [nome, email, senha, id_usuario]);

        res.status(200).json("Usuário atualizado com sucesso");
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json("Erro interno no servidor");
    }
})

export default router;