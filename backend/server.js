require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PlantSchema = new mongoose.Schema({
  name: String,
  species: String,
  location: String,
  notes: String
},{ timestamps:true });
const Plant = mongoose.model('Plant', PlantSchema);

app.get('/api/plants', async (req,res)=> {
  const plants = await Plant.find().sort({createdAt:-1});
  res.json(plants);
});
app.post('/api/plants', async (req,res)=> {
  const p = new Plant(req.body);
  await p.save();
  res.status(201).json(p);
});
app.put('/api/plants/:id', async (req,res)=> {
  const p = await Plant.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(p);
});
app.delete('/api/plants/:id', async (req,res)=> {
  await Plant.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URI)
  .then(()=> app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`)))
  .catch(err=> console.error('MongoDB error', err));
