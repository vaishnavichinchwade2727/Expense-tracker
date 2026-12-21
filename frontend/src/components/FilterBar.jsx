// Search box and category filter.
const categories = ["All", "Food", "Travel", "Shopping", "Bills", "Other"];

function FilterBar({ search, setSearch, category, setCategory }) {
  return (
    <div className="card filter-bar">
      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FilterBar;
