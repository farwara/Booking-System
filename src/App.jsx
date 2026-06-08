import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, Search, Trash2 } from 'lucide-react';
import servicesSeed from './data/services.json';

const API = 'http://localhost:3001/bookings';

export default function App(){
  const [bookings,setBookings]=useState([]);
  const [query,setQuery]=useState('');
  const [form,setForm]=useState({name:'', service:servicesSeed[0].name, date:'', time:'09:00'});
  const [notice,setNotice]=useState('');

  useEffect(()=>{
    fetch(API).then(r=>r.json()).then(setBookings).catch(()=>{
      setBookings([{id:1,name:'Demo User',service:'Doctor Consultation',date:'2026-06-12',time:'10:00',status:'Local Demo'}]);
      setNotice('JSON Server is offline, showing local demo data. Run: npm run server');
    });
  },[]);

  const filtered=useMemo(()=>bookings.filter(b=>`${b.name} ${b.service} ${b.date}`.toLowerCase().includes(query.toLowerCase())),[bookings,query]);

  async function addBooking(e){
    e.preventDefault();
    const newBooking={...form,status:'Confirmed'};
    try{
      const res=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(newBooking)});
      const saved=await res.json();
      setBookings([saved,...bookings]);
    }catch{ setBookings([{...newBooking,id:Date.now()},...bookings]); }
    setForm({...form,name:'',date:''});
  }

  async function removeBooking(id){
    try{ await fetch(`${API}/${id}`,{method:'DELETE'}); }catch{}
    setBookings(bookings.filter(b=>b.id!==id));
  }

  return <main className="container">
    <section className="hero"><CalendarCheck size={42}/><div><h1>Booking System</h1><p>React appointment booking app using JSON Server API + JSON seed data.</p></div></section>
    {notice && <p className="notice">{notice}</p>}
    <section className="grid">
      <form className="card" onSubmit={addBooking}><h2>Create Booking</h2>
        <input required placeholder="Customer name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>{servicesSeed.map(s=><option key={s.id}>{s.name}</option>)}</select>
        <input required type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
        <input required type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/>
        <button>Book Appointment</button>
      </form>
      <div className="card"><h2>Services</h2>{servicesSeed.map(s=><div className="service" key={s.id}><b>{s.name}</b><span>{s.duration} • ${s.price}</span></div>)}</div>
    </section>
    <section className="card"><div className="toolbar"><h2>Bookings</h2><label><Search size={16}/><input placeholder="Search bookings" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
      <div className="list">{filtered.map(b=><article className="booking" key={b.id}><div><b>{b.name}</b><p>{b.service} • {b.date} at {b.time}</p><small>{b.status}</small></div><button className="ghost" onClick={()=>removeBooking(b.id)}><Trash2 size={16}/></button></article>)}</div>
    </section>
  </main>
}
