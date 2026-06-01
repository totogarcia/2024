'use strict'

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var informacionSchema = Schema({
    nombre: String,
    ticker: String,
    sectorEspanol: String,
    sectorIngles: String,
    sectorChino: String,
    sectorArabe: String,
    sectorItaliano: String,
    sectorAleman: String,
    sectorFrances: String,
    sectorPortugues: String,
    sectorRuso: String,
    sectorIndi: String,
    sectorJapones: String,
    descripcionEspanol: String,
    descripcionIngles: String,
    descripcionChino: String,
    descripcionArabe: String,
    descripcionItaliano: String,
    descripcionAleman: String,
    descripcionFrances: String,
    descripcionPortugues: String,
    descripcionRuso: String,
    descripcionIndi: String,
    descripcionJapones: String
});

module.exports = mongoose.model('informacion', informacionSchema);