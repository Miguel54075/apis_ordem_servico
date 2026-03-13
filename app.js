import express from 'express';
import rotasUsuarios from './src/routes/rotasUsuarios.js';
import rotasDepartamentos from './src/routes/rotasDepartamentos.js';
import rotasOrdem from './src/routes/rotasOrdem.js';
import { BD, testarConexao } from './db.js';

import swaggerUi from 'swagger-ui-express';
import documentacao from './config/swagger.js';

const app = express();
app.use(express.json());
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(documentacao))

app.get('/', async (req, res) => {
    await testarConexao();
    res.json("API Funcionando!");
});

app.use(rotasUsuarios);
app.use(rotasDepartamentos);
app.use(rotasOrdem);

const porta = 3000;

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});
