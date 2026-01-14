const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const Brand = require('../models/Brand');

// POST - créer une nouvelle voiture
router.post('/', async (req, res) => 
{
    try 
    {
        const { name, engine, year, price, brand, reserved } = req.body || {};

        // Validation simple
        if (!name?.trim() || !engine?.trim() || !year || !price || !brand) 
        {
            return res.status(400).json({ error: "Tous les champs obligatoires doivent être renseignés : name, engine, year, price, brand" });
        }

        // Vérification que la marque existe
        const brandExists = await Brand.findById(brand);
        if (!brandExists) 
        {
            return res.status(400).json({ error: "Marque invalide" });
        }

        const newCar = new Car
        ({
            name: name.trim(),
            engine: engine.trim(),
            year,
            price,
            brand,
            reserved: reserved || false
        });

        const savedCar = await newCar.save();
        await savedCar.populate('brand');

        res.status(201).json(savedCar);

    } catch (error) 
    {
        console.error("Erreur POST /api/cars:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la création de la voiture" });
    }
});

// GET - récupérer toutes les voitures
router.get('/', async (req, res) => 
    {
    try 
    {
        const cars = await Car.find().populate('brand');
        res.status(200).json(cars || []);
    } catch (error) {
        console.error("Erreur GET /api/cars:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la récupération des voitures" });
    }
});

// GET - récupérer une voiture par ID
router.get('/:id', async (req, res) => 
{
    try 
    {
        const car = await Car.findById(req.params.id).populate('brand');
        if (!car) return res.status(404).json({ error: "Voiture non trouvée" });
        res.status(200).json(car);
    } catch (error) 
    {
        console.error("Erreur GET /api/cars/:id:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la récupération de la voiture" });
    }
});

// PUT - mettre à jour une voiture
router.put('/:id', async (req, res) => 
{
    try 
    {
        const { name, engine, year, price, brand, reserved } = req.body || {};

        // Validation minimale côté serveur
        if (!name?.trim() || !engine?.trim() || !year || !price || !brand) 
        {
            return res.status(400).json({ error: "Tous les champs obligatoires doivent être renseignés : name, engine, year, price, brand" });
        }

        // Vérification que la marque existe
        const brandExists = await Brand.findById(brand);
        if (!brandExists) return res.status(400).json({ error: "Marque invalide" });

        const updatedCar = await Car.findByIdAndUpdate
        (
            req.params.id,
            { name: name.trim(), engine: engine.trim(), year, price, brand, reserved: reserved || false },
            { new: true }
        ).populate('brand');

        if (!updatedCar) return res.status(404).json({ error: "Voiture non trouvée" });

        res.status(200).json(updatedCar);

    } catch (error) 
    {
        console.error("Erreur PUT /api/cars/:id:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la mise à jour de la voiture" });
    }
});

// PATCH - changer le statut réservé
router.patch('/:id/reserve', async (req, res) => 
    {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) return res.status(404).json({ error: "Voiture non trouvée" });

        car.reserved = !car.reserved;
        const updatedCar = await car.save();
        await updatedCar.populate('brand');

        res.status(200).json(updatedCar);

    } catch (error) {
        console.error("Erreur PATCH /api/cars/:id/reserve:", error.message);
        res.status(500).json({ error: "Erreur serveur lors du changement du statut réservé" });
    }
});

// DELETE /api/cars/:id - supprimer une voiture
router.delete('/:id', async (req, res) => 
{
    try 
    {
        const deletedCar = await Car.findByIdAndDelete(req.params.id);
        if (!deletedCar) return res.status(404).json({ error: "Voiture non trouvée" });
        res.status(200).json(deletedCar);
    } catch (error) 
    {
        console.error("Erreur DELETE /api/cars/:id:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la suppression de la voiture" });
    }
});

module.exports = router;
