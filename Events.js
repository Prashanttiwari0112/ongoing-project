import React, { useEffect, useState } from 'react';

export default function Events(){
  const [events, setEvents] = useState([]);

  useEffect(()=>{
    fetch('/api/data')
      .then(r=>r.json())
      .then(d=> setEvents(d.events || []))
      .catch(()=>{
        setEvents([
          {title:'Sports Meet 2025', date:'Sept 10, 2025', link:'#registration'},
          {title:'Tarang Fest', date:'Sept 20, 2025', link:'#registration'}
        ]);
      });
  },[]);

  return (
    <section className="section">
      <h2>Upcoming Events</h2>
      <p className="muted">Register button dabao—seedha form pe le jayega.</p>
      <div className="grid cols-3">
        {events.map((e,i)=>(
          <div key={i} className="card">
            <span className="badge">{e.date}</span>
            <h3>{e.title}</h3>
            <p>{e.about || ''}</p>
            <a href={e.link}><button className="btn">Register</button></a>
          </div>
        ))}
      </div>
    </section>
  );
}
