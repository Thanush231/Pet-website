const express = require("express");
const app = express();
app.use(express.json());
const pets = [
  { id: 1, name: "Bella", type: "Dog", image: "https://tse3.mm.bing.net/th/id/OIP.Z4sitfrY6HNPqpWOne--vQHaE8" },
  { id: 2, name: "Milo", type: "Cat", image: "https://images.unsplash.com/photo-1529778873920-4da4926a72c2" },
];
const petDetails = {
  1: {
    id: 1,
    name: "Bella",
    type: "Dog",
    age: 3,
    breed: "Golden Retriever",
    fun_fact: "I am happy",
    image: "https://tse3.mm.bing.net/th/id/OIP.Z4sitfrY6HNPqpWOne--vQHaE8"
  },
  2: {
    id: 2,
    name: "Milo",
    type: "Cat",
    age: 2,
    breed: "Siamese",
    fun_fact: "I am a good viber",
    image: "https://images.unsplash.com/photo-1529778873920-4da4926a72c2"
  },
  
};
app.get("/pets", (req, res) => {
  res.json(pets);
});
app.get("/pets/:id", (req, res) => {
  const petId = parseInt(req.params.id);
  const pet = petDetails[petId];
  if (pet) {
    res.json(pet);
  } else {
    res.status(404).json({ message: "Pet not found" });
  }
});
app.post("/adopt", (req, res) => {
  const { pet_id, applicant_name, email, reason } = req.body;
  res.json({
    adoption_id: Math.floor(Math.random() * 10000),
    status: "pending_review",
    message: "Your adoption request has been received!"
  });
});
app.listen(3000, () => {
  console.log("Server started");
});