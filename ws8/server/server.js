require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('../public'));

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('ติดต่อ Mongodb เรียบร้อยแล้ว'))
    .catch(err => console.log('เกิดข้อผิดพลาดในการติดต่อ Mongodb: ', err));

const menuSchema = new mongoose.Schema({
    name: String,
    price: Number,
    cat: String
});

const Menus = mongoose.model('menus', menuSchema);

app.get('/api/menus/:filter', async (req, res) => {
    try {
        const { filter } = req.params;
        let menuItems;
        
        if (filter === "all") {
            menuItems = await Menus.find();
        } else {
            menuItems = await Menus.find({ cat: filter });
        }
        
        res.json(menuItems);
    } catch (err) {
        res.status(500).json({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูล' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server กำลังทำงานที่พอร์ต ${PORT}`);
});