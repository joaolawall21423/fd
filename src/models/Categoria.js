const BaseModel = require('./BaseModel');

class Categoria extends BaseModel {
  constructor({ id, nome,decricao }) {
    super(id);
    this.nome = nome;
    this.descricao = decricao;
    
  }
}

module.exports = Categoria;
