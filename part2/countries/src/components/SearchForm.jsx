const SearchForm = ({ value, onChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        find countries: <input name="name" value={value} onChange={onChange} />
      </div>
    </form>
  );
};

export default SearchForm;
