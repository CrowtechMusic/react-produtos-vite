import React, { useState, useEffect } from 'react'
import ProdutoCard from './components/ProdutoCard'

const initialData = [
  { id: 1, nome: 'Caminha Nuvem', preco: 129.9, descricao: 'Cama ultra macia para noites confortáveis.', imagem: '<scr />
  <public></public>/imagens/caminha.svg' },
  { id: 2, nome: 'Brinquedo Squeaky', preco: 39.9, descricao: 'Brinquedo durável e divertido.', imagem: '/imagens/brinquedo.svg' },
  { id: 3, nome: 'Coleira Trend', preco: 59.9, descricao: 'Coleira estilosa e segura.', imagem: '/imagens/coleira.svg' }
]

export default function App(){
  const [produtos, setProdutos] = useState([])
  const [loading, setLoading] = useState(true)

  // Form state
  const [nome, setNome] = useState('')
  const [preco, setPreco] = useState('')
  const [descricao, setDescricao] = useState('')
  const [imagem, setImagem] = useState('')

  useEffect(()=>{
    // Simula fetch
    setLoading(true)
    const timer = setTimeout(()=>{
      setProdutos(initialData)
      setLoading(false)
    }, 1200)
    return ()=> clearTimeout(timer)
  },[])

  function handleAdd(e){
    e.preventDefault()
    if(!nome.trim() || !preco || !descricao.trim()){
      alert('Por favor preencha os campos obrigatórios: nome, preço e descrição.')
      return
    }
    const novo = {
      id: Date.now(),
      nome,
      preco: parseFloat(preco),
      descricao,
      imagem
    }
    setProdutos(prev => [novo, ...prev])
    // reset
    setNome(''); setPreco(''); setDescricao(''); setImagem('')
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Catálogo de Produtos</h1>
        <p className="subtitle">Exemplo com Vite + React — componentes reutilizáveis, formulário controlado e useEffect.</p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>Adicionar Produto</h2>
          <form onSubmit={handleAdd} className="form">
            <label>Nome *</label>
            <input value={nome} onChange={e=>setNome(e.target.value)} placeholder="Nome do produto" />

            <label>Preço (R$) *</label>
            <input value={preco} onChange={e=>setPreco(e.target.value)} type="number" step="0.01" placeholder="Ex: 49.90" />

            <label>Descrição *</label>
            <textarea value={descricao} onChange={e=>setDescricao(e.target.value)} placeholder="Descrição do produto" />

            <label>URL da imagem (opcional)</label>
            <input value={imagem} onChange={e=>setImagem(e.target.value)} placeholder="https://..." />

            <button type="submit" className="btn">Adicionar</button>
          </form>
        </section>

        <section className="catalog-section">
          <h2>Produtos</h2>
          {loading ? <p className="loading">Carregando...</p> : (
            produtos.length === 0 ? <p>Nenhum produto cadastrado.</p> :
            <div className="grid">
              {produtos.map(p => (
                <ProdutoCard key={p.id} nome={p.nome} preco={p.preco} descricao={p.descricao} imagem={p.imagem} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">Feito com ❤️ — Exemplo para módulo</footer>
    </div>
  )
}
