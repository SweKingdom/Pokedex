import { useState } from 'react';

const TYPES = ['normal','fire','water','electric','grass','ice','fighting','poison','ground','flying','psychic','bug','rock','ghost','dragon','dark','steel','fairy'];

export default function SearchBar({ onSearch }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [ability, setAbility] = useState('');
  const [minWeight, setMinWeight] = useState('');
  const [maxWeight, setMaxWeight] = useState('');
  const [minHeight, setMinHeight] = useState('');
  const [maxHeight, setMaxHeight] = useState('');

  const submit = () => onSearch({
    name: name.toLowerCase().trim(),
    type,
    ability: ability.toLowerCase().trim().replace(/\s+/g, '-'),
    minWeight: minWeight ? Number(minWeight) : null,
    maxWeight: maxWeight ? Number(maxWeight) : null,
    minHeight: minHeight ? Number(minHeight) : null,
    maxHeight: maxHeight ? Number(maxHeight) : null,
  });

  const clear = () => {
    setName(''); setType(''); setAbility('');
    setMinWeight(''); setMaxWeight('');
    setMinHeight(''); setMaxHeight('');
    onSearch({ name:'', type:'', ability:'', minWeight:null, maxWeight:null, minHeight:null, maxHeight:null });
  };

  const onKey = (e) => e.key === 'Enter' && submit();

  return (
    <div className="px-4 py-3">
      <div className="row g-2 mb-2">
        <div className="col-auto">
          <input className="form-control" placeholder="Name..." value={name} onChange={e => setName(e.target.value)} onKeyDown={onKey} />
        </div>
        <div className="col-auto">
          <select className="form-select" value={type} onChange={e => setType(e.target.value)}>
            <option value="">All types</option>
            {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="col-auto">
          <input className="form-control" placeholder="Ability (e.g. blaze)..." value={ability} onChange={e => setAbility(e.target.value)} onKeyDown={onKey} />
        </div>
      </div>
      <div className="row g-2 align-items-center mb-2">
        <div className="col-auto"><span className="fw-semibold small">Weight (kg)</span></div>
        <div className="col-auto"><input type="number" className="form-control" style={{width:90}} placeholder="Min" value={minWeight} onChange={e => setMinWeight(e.target.value)} min="0" /></div>
        <div className="col-auto">–</div>
        <div className="col-auto"><input type="number" className="form-control" style={{width:90}} placeholder="Max" value={maxWeight} onChange={e => setMaxWeight(e.target.value)} min="0" /></div>
        <div className="col-auto ms-3"><span className="fw-semibold small">Height (m)</span></div>
        <div className="col-auto"><input type="number" className="form-control" style={{width:90}} placeholder="Min" value={minHeight} onChange={e => setMinHeight(e.target.value)} min="0" step="0.1" /></div>
        <div className="col-auto">–</div>
        <div className="col-auto"><input type="number" className="form-control" style={{width:90}} placeholder="Max" value={maxHeight} onChange={e => setMaxHeight(e.target.value)} min="0" step="0.1" /></div>
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-primary" onClick={submit}>Search</button>
        <button className="btn btn-outline-secondary" onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
