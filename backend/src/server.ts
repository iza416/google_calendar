import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();


process.env.DATABASE_URL = 'mysql://root:@localhost:3306/eventos';

const app = express();
const prisma = new PrismaClient();

const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());


app.get('/events', async (req, res) => {
  try {
    const events = await prisma.event.findMany();
    res.json(events);
  } catch (error) {
    console.error('Erro ao buscar eventos:', error);
    res.status(500).json({ error: 'Erro ao buscar eventos' });
  }
});


app.post('/events', async (req, res) => {
  const { titulo, descricao, localizacao, startTime, endTime } = req.body;
  try {
    const newEvent = await prisma.event.create({
      data: {
        titulo,
        descricao,
        localizacao,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
      },
    });
    res.status(201).json(newEvent);
  } catch (error) {
    console.error('Erro ao criar evento:', error);
    res.status(500).json({ error: 'Erro ao criar evento' });
  }
});


app.post('/auth/google', async (req, res) => {
  const { email, nome } = req.body;
  
  try {
    
    let user = await prisma.user.findUnique({ where: { email } });
    
    
    if (!user) {
      user = await prisma.user.create({
        data: { 
          email, 
          nome: nome || 'Usuário Google' 
        },
      });
    }
    
    
    res.json({ user });
  } catch (error) {
    console.error('Erro detalhado na autenticação:', error);
    res.status(500).json({ error: 'Erro na autenticação' });
  }
});

app.listen(PORT, () => {
  console.log(` Servidor rodando na porta ${PORT}`);
});