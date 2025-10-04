import './componetsStyle/selectorDataBase.css'

export default function SelectorDataBase() {
  return (
    <div className='selectorDataBase'>
        <div className="selecters">
          <div className="select active">
            <div className="database">
              <i class="bi bi-database-check"></i>
              <span> Banco de dados adicionado pela empresa</span>
            </div>
            <div className="add">
              <i class="bi bi-check-circle-fill"></i>
              <span> adicionado</span>
            </div>
          </div>
          <div className="select">Outros</div>
        </div>
    </div>
  );
}