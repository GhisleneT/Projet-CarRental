const express = require('express'); 
const router = express.Router();
const Brand = require('../models/Brand');

// POST - créer une nouvelle marque
router.post('/', async (req, res) => 
{
    try 
    {
        const name = req.body?.name?.trim();
        if (!name) 
        {
            return res.status(400).json({ error: "Le nom de la marque est requis" });
        }
        const newBrand = new Brand({ name });
        const savedBrand = await newBrand.save();
        res.status(201).json(savedBrand);
    } catch (error) 
    {
        console.error("Erreur POST /api/brands:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la création de la marque" });
    }
});

// GET - récupérer toutes les marques
router.get('/', async (req, res) => 
{
    try 
    {
        const brands = await Brand.find().lean();
        res.status(200).json(brands || []);
    } catch (error) 
    {
        console.error("Erreur GET /api/brands:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la récupération des marques" });
    }
});

// GET - récupérer une marque par ID
router.get('/:id', async (req, res) => 
    {
    try 
    {
        const brand = await Brand.findById(req.params.id);
        if (!brand) 
        {
            return res.status(404).json({ error: 'Brand non trouvé' });
        }
        res.status(200).json(brand);
    } catch (error) 
    {
        console.error("Erreur GET /api/brands/:id:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la récupération de la marque" });
    }
});

// PUT - mettre à jour une marque
router.put('/:id', async (req, res) => 
{
    try 
    {
        const name = req.body?.name?.trim();
        if (!name) 
        {
            return res.status(400).json({ error: "Le nom de la marque est requis pour la mise à jour" });
        }

        const updatedBrand = await Brand.findByIdAndUpdate
        (
            req.params.id,
            { name },
            { new: true }
        );

        if (!updatedBrand) 
        {
            return res.status(404).json({ error: 'Brand non trouvé' });
        }

        res.status(200).json(updatedBrand);

    } catch (error) 
    {
        console.error("Erreur PUT /api/brands/:id:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la mise à jour de la marque" });
    }
});

// DELETE - supprimer une marque
router.delete('/:id', async (req, res) => 
{
    try {
        const deletedBrand = await Brand.findByIdAndDelete(req.params.id);
        if (!deletedBrand) 
        {
            return res.status(404).json({ error: 'Brand non trouvé' });
        }
        res.status(200).json(deletedBrand);

    } catch (error) 
    {
        console.error("Erreur DELETE /api/brands/:id:", error.message);
        res.status(500).json({ error: "Erreur serveur lors de la suppression de la marque" });
    }
});

module.exports = router;
