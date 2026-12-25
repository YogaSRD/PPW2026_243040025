// src/components/SearchBar.jsx (Fitur Pencarian Tugas — PRD Iterasi 3)
function SearchBar({ keyword, onKeywordChange, resultCount, totalCount }) {
  const sedangMencari = keyword.trim() !== '';

  return (
    <div className="pencarian">
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Cari tugas berdasarkan judul..."
          aria-label="Cari tugas"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
        {keyword !== '' && (
          <button
            type="button"
            className="tombol tombol-filter"
            onClick={() => onKeywordChange('')}
          >
            Reset
          </button>
        )}
      </div>
      {sedangMencari && (
        <p className="info-pencarian">
          Ditemukan {resultCount} dari {totalCount} tugas
        </p>
      )}
    </div>
  );
}

export default SearchBar;
