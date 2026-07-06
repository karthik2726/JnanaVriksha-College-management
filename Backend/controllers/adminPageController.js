const AdminPage = require('../Modules/adminPageModel');

const getAdminPages = async (req, res) => {
    try {
        const pages = await AdminPage.find().sort({ createdAt: -1 });
        res.json(pages);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const getAdminPageById = async (req, res) => {
    try {
        const page = await AdminPage.findById(req.params.id);
        if (!page) return res.status(404).json({ message: 'Not found' });
        res.json(page);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const createAdminPage = async (req, res) => {
    try {
        const { title, content, category } = req.body;
        const page = new AdminPage({ title, content, category, createdBy: req.user ? req.user.id : null });
        await page.save();
        res.status(201).json(page);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const updateAdminPage = async (req, res) => {
    try {
        const page = await AdminPage.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!page) return res.status(404).json({ message: 'Not found' });
        res.json(page);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

const deleteAdminPage = async (req, res) => {
    try {
        const page = await AdminPage.findByIdAndDelete(req.params.id);
        if (!page) return res.status(404).json({ message: 'Not found' });
        res.json({ message: 'Deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
    getAdminPages,
    getAdminPageById,
    createAdminPage,
    updateAdminPage,
    deleteAdminPage
};