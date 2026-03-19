
import Button from './Button'
const PersonForm = ({ addPerson, newName, handleInputChange, newNumber }) => {
  return (
    <form onSubmit={addPerson}>
      <div>
        name: <input name="name" value={newName} onChange={handleInputChange} />
      </div>
      <div>
        number: <input name="number" value={newNumber} onChange={handleInputChange} />
      </div>
      <Button onClick={addPerson} text="add" />
    </form>
  )
}
export default PersonForm