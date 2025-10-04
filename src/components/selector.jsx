import './componetsStyle/selector.css'

export default function LanguageSelector() {
  return (
    <div className='selector'>
        <label>
            <select
                name="selectedFruit"
                defaultValue={['pt']}
                multiple={true}
            >
                <option value="pt">Português</option>
                <option value="pt-br">Português (Brazil)</option>
                <option value="pt-ao">Português (Angolano)</option>
                <option value="pt-ao">Português (tester)</option>
            </select>
        </label>
    </div>
  );
}