import { useState, useEffect} from 'react'
import personService from './services/persons'
import Notification from './components/Notification' 
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newEntry, setNewEntry] = useState({ name: '', number: '' })
  const [searchTerm, setSearchTerm] = useState('')
  const [Message, setMessage] = useState(null)

  useEffect(() => {
    personService.getAll().then(initialPersons => {
      setPersons(initialPersons)
    })
  }, [])

  // 3秒后自动清除通知消息
  const showNotification = (message) => {
    setMessage(message)
    setTimeout(() => {
      setMessage(null)
    }, 3000)
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setNewEntry({ ...newEntry, [name]: value })
  }

  const handleSearchTermChange = (event) => {
    setSearchTerm(event.target.value)
  }

  const addPerson = (event) => {
    event.preventDefault()

    const existingPerson = persons.find(person => person.name === newEntry.name)
    
    if (existingPerson) {
      const confirmUpdate = window.confirm(`${newEntry.name} is already added to phonebook, replace the old number with a new one?`)
      if (confirmUpdate) {
        const updatedPerson = { ...existingPerson, number: newEntry.number }
        personService
          .update(existingPerson.id, updatedPerson)
          .then(returnedPerson => {
            setPersons(persons.map(person => person.id === existingPerson.id ? returnedPerson : person))
            showNotification(`Updated ${newEntry.name}`)
            setNewEntry({ name: '', number: '' })
          })
          .catch(() => {
            showNotification(`Error: ${existingPerson.name} has already been removed from server`)
            setPersons(persons.filter(person => person.id !== existingPerson.id))
          })
      } 
      return
    }

    const personObject = {
      name: newEntry.name,
      number: newEntry.number,
    }

    personService.create(personObject).then(returnedPerson => {
      setPersons(persons.concat(returnedPerson))
      showNotification(`Added ${newEntry.name}`)
    })

    setNewEntry({ name: '', number: '' })
  }

  const deletePerson = (id) => {
    if (window.confirm('Are you sure you want to delete this person?')) { 
      personService
        .deletePerson(id)
        .then(() => {
          setPersons(persons.filter(person => person.id !== id))
        })
    }
  }

  return (
    <div>
      <Notification message={Message} />
      <h2>Phonebook</h2>
      <Filter searchTerm={searchTerm} 
              handleSearchTermChange={handleSearchTermChange} />
      <h2>Add a new</h2>
      <PersonForm addPerson={addPerson} 
                  newName={newEntry.name} 
                  handleInputChange={handleInputChange}   
                  newNumber={newEntry.number} />  
      <h2>Numbers</h2>
      <Persons personsToShow={persons.filter(person => 
        person.name.toLowerCase().includes(searchTerm.toLowerCase()))} 
        deletePerson={deletePerson} />
    </div>
  )
}

export default App