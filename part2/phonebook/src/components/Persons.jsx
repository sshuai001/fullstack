import Button from "./Button";

const Persons = ({ personsToShow, deletePerson }) => {
  return (
    <ul>
      {personsToShow.map((person) => (
        <li key={person.id}>
          {person.name} {person.number}
          <Button onClick={() => deletePerson(person.id)} text="delete" />
        </li>
      ))}
    </ul>
  );
};

export default Persons;
