import { useState, useEffect } from 'react'
import Header from '../../components/Header/Header'
import { API_URL } from '../../config/api'
import './List.css'

function List() {
  const [people, setPeople] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editFormData, setEditFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: ''
  })

  useEffect(() => {
    fetchPeople()
  }, [])

  const fetchPeople = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/people`)
      const data = await response.json()

      if (response.ok) {
        setPeople(data.data || [])
      } else {
        setMessage('Erro ao carregar pessoas')
      }
    } catch (error) {
      setMessage('Erro ao conectar com o servidor')
      console.error('Erro:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (person) => {
    setEditingId(person._id)
    setEditFormData({
      name: person.name || '',
      email: person.email || '',
      phone: person.phone || '',
      age: person.age || ''
    })
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditFormData({
      name: '',
      email: '',
      phone: '',
      age: ''
    })
  }

  const handleUpdateChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    })
  }

  const handleUpdate = async (id) => {
    try {
      const dataToSend = {
        ...editFormData,
        age: editFormData.age ? parseInt(editFormData.age) : ''
      }

      const response = await fetch(`${API_URL}/people/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      })

      if (response.ok) {
        await fetchPeople()
        setEditingId(null)
        setMessage('Pessoa atualizada com sucesso!')
        setTimeout(() => setMessage(''), 3000)
      } else {
        const data = await response.json()
        setMessage(data.error || 'Erro ao atualizar pessoa')
      }
    } catch (error) {
      setMessage('Erro ao conectar com o servidor')
      console.error('Erro:', error)
    }
  }

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/people/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setPeople(people.filter(person => person._id !== id))
        setMessage('Pessoa excluída com sucesso!')
        setTimeout(() => setMessage(''), 3000)
      } else {
        const data = await response.json()
        setMessage(data.error || 'Erro ao excluir pessoa')
      }
    } catch (error) {
      setMessage('Erro ao conectar com o servidor')
      console.error('Erro:', error)
    }
  }

  // Filtrar pessoas pelo nome
  const filteredPeople = people.filter(person =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <Header />
      <div className="list-container">
        <h1>Lista de Pessoas</h1>
        
        <div className="search-container">
          <input
            type="text"
            placeholder="Buscar por nome..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {message && (
          <p className={message.includes('sucesso') ? 'message success' : 'message error'}>
            {message}
          </p>
        )}

        {loading ? (
          <p className="empty-message">Carregando...</p>
        ) : people.length === 0 ? (
          <p className="empty-message">Nenhuma pessoa cadastrada.</p>
        ) : filteredPeople.length === 0 ? (
          <p className="empty-message">Nenhuma pessoa encontrada com esse nome.</p>
        ) : (
          <table className="people-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Telefone</th>
                <th>Idade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredPeople.map((person) => (
                editingId === person._id ? (
                  <tr key={person._id} className="editing-row">
                    <td>
                      <input
                        type="text"
                        name="name"
                        value={editFormData.name}
                        onChange={handleUpdateChange}
                        className="edit-input"
                        required
                      />
                    </td>
                    <td>
                      <input
                        type="email"
                        name="email"
                        value={editFormData.email}
                        onChange={handleUpdateChange}
                        className="edit-input"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        name="phone"
                        value={editFormData.phone}
                        onChange={handleUpdateChange}
                        className="edit-input"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        name="age"
                        value={editFormData.age}
                        onChange={handleUpdateChange}
                        className="edit-input"
                        min="0"
                      />
                    </td>
                    <td>
                      <button
                        className="btn-save"
                        onClick={() => handleUpdate(person._id)}
                      >
                        Salvar
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={handleCancelEdit}
                      >
                        Cancelar
                      </button>
                    </td>
                  </tr>
                ) : (
                  <tr key={person._id}>
                    <td>{person.name}</td>
                    <td>{person.email}</td>
                    <td>{person.phone}</td>
                    <td>{person.age}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(person)}
                        >
                          Editar
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(person._id)}
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default List
