const mongoose = require('mongoose');
const { nanoid } = require('nanoid');

const urlSchema = new mongoose.Schema({
    fullUrl: {type:String, required:true},
    shortCode: {type:String, required:true, default: () => nanoid(6)},
    clicks: {type:Number, require:true, default: 0}
}, { timestamps: true}); 

module.exports = mongoose.model('Url',urlSchema);