function DatabaseList() {
  // Aqui crias um array com os nomes das tabelas
  const tables = [
    "Users_id",
    "Posts",
    "Comments",
    "Profiles",
    "Messages",
    "Logs",
    "Settings",
    "Notifications"
  ];

  return (
    <div className="dataBaseList">
      <div className="database_header">
        <i className="bi bi-grid-3x3-gap-fill"></i>
        <h3>{tables.length} Tabelas</h3>
      </div>

      {tables.map((table, index) => (
        <div key={index} className="database_tables pointer">
          <i className="bi bi-grid-3x3-gap-fill"></i>
          <h3>{table}</h3>
        </div>
      ))}
    </div>
  );
}

export default DatabaseList;
