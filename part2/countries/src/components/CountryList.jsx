const CountryList = ({ countries, onSelect }) => {
  return (
    <div>
      {countries.map((c) => (
        <p key={c.name.common}>
          {c.name.common} <button onClick={() => onSelect(c)}>show</button>
        </p>
      ))}
    </div>
  );
};

export default CountryList;
