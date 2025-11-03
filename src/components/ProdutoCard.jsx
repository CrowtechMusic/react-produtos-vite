import React from 'react'

export default function ProdutoCard({ nome, preco, descricao, imagem }){
  return (
    <article className="card">
      {imagem ? <img src={imagem} alt={nome} className="card-img" /> : <div className="card-placeholder">Sem imagem</div>}
      <div className="card-body">
        <h3>{nome}</h3>
        <p className="desc">{descricao}</p>
        <div className="card-footer">
          <span className="price">R$ {preco.toFixed(2)}</span>
          <button className="btn-sm">Comprar</button>
        </div>
      </div>
    </article>
  )
}
