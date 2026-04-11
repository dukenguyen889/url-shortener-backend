const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Url = require('./urlModel'); 
require('dotenv').config();
const DB_URL = process.env.DB_URL;
const app = express();
mongoose.connect(DB_URL)
  .then(() => console.log("✅ Đã kết nối MongoDB Atlas thành công!"))
  .catch((err) => console.error("❌ Lỗi kết nối MongoDB:", err));
app.use(cors());
const port = process.env.PORT || 3000;
app.use(express.json());

app.post('/api/urls', async (req, res) => {
    try{
    const { fullUrl } = req.body;
    const newUrl = await Url.create({ fullUrl });
    res.json(newUrl);
    }
    catch(error){
        res.status(500).json({ error: "Không tạo được link!" });
    } 
});

app.get('/api/urls', async(req,res) =>{
    try {
        const urlList = await Url.find({}); 
        res.json(urlList);
    } catch (error) {
        res.status(500).json({ error: "Không lấy được danh sách!" });
    }
});

app.get('/api/urls/:id', async(req,res) =>{
    try{
        const urlData = await Url.findById(req.params.id);
        if(urlData){
            res.json(urlData);
        } else {
            res.status(404).json({ error: "Không tìm thấy link!" });
        }
    }
    catch(error){
        res.status(500).json({ error: "Không lấy được danh sách!" });
    }
});

app.delete('/api/urls/:id', async(req,res) =>{
    try{
        const urlData = await Url.findByIdAndDelete(req.params.id);
        if(urlData){
            res.json({ message: "Xóa thành công!" });
        } else {
            res.status(404).json({ error: "Không tìm thấy link này!" });
        }   
    }
    catch(error){
        res.status(500).json({ error: "Không xóa được!" });
    }
}); 

app.get('/:slug', async (req, res) => {
    const urlData = await Url.findOne({ shortCode: req.params.slug });

    if (urlData) {
        urlData.clicks++; 
        await urlData.save();
        return res.redirect(urlData.fullUrl); 
    } else {
        res.status(404).send('Không tìm thấy link này!');
    }
});
app.listen(port,'0.0.0.0', () => {
    console.log(`Server ở port ${port}`);
});