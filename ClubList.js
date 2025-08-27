import React, { useEffect, useState } from 'react';

export default function ClubList(){
  const [clubs, setClubs] = useState([]);

  useEffect(()=>{
    fetch('/api/data')
      .then(r=>r.json())
      .then(d=> setClubs(d.clubs || []))
      .catch(()=>{
        // fallback to default if backend not running
        setClubs([
          {name:'Sports Club', desc:'Athletics, cricket & more.'},
          {name:'Tarang Club', desc:'Cultural events and performances.'},
          {name:'Manchan Club', desc:'Theatre & dramas.'}
        ]);
      });
  },[]);

  return (
    <section className="section">
      <h2>Clubs</h2>
      <p className="muted">College me 10 clubs—niche ke cards me dekh lo aur join karne ke liye Registration section use karo.</p>
      <div className="grid cols-3">
        {clubs.map((c, i)=> (
          <div key={i} className="card">
            <span className="badge">{c.name.split(' ')[0]}</span>
            <h3>{c.name}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
