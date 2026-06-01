'use strict'

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var stopSchema = Schema({
    nombre: String,
    ticker: String,
    fecha: String,
    stop: String,
});

module.exports = mongoose.model('stop', stopSchema);