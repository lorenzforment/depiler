import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/Header/Header'
import { API_URL } from '../../config/api'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: ''
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const dataToSend = {
        ...formData,
        age: formData.age ? parseInt(formData.age) : ''
      }

      const response = await fetch(`${API_URL}/people`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage('Pessoa cadastrada com sucesso!')
        setFormData({
          name: '',
          email: '',
          phone: '',
          age: ''
        })
        setTimeout(() => {
          navigate('/list')
        }, 1500)
      } else {
        setMessage(data.error || 'Erro ao cadastrar pessoa')
      }
    } catch (error) {
      setMessage('Erro ao conectar com o servidor')
      console.error('Erro:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Header />
      <div className="home-container">
        <h1>Cadastro de Pessoa</h1>
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nome:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Telefone:</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="age">Idade:</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              min="0"
            />
          </div>

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Salvando...' : 'Salvar'}
          </button>
          {message && (
            <p className={message.includes('sucesso') ? 'message success' : 'message error'}>
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  )
}

export default Home
