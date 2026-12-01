
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [page, setPage] = useState('home');
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('pokiza_tasks') || '[]'));
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('pokiza_orders') || '[]'));
  const [children, setChildren] = useState(() => JSON.parse(localStorage.getItem('pokiza_children') || '[]'));
  const [medicines, setMedicines] = useState(() => JSON.parse(localStorage.getItem('pokiza_meds') || '[]'));
  const [shopping, setShopping] = useState(() => JSON.parse(localStorage.getItem('pokiza_shop') || '[]'));
  const [reminders, setReminders] = useState(() => JSON.parse(localStorage.getItem('pokiza_reminders') || '[]'));

  useEffect(() => localStorage.setItem('pokiza_tasks', JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem('pokiza_orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('pokiza_children', JSON.stringify(children)), [children]);
  useEffect(() => localStorage.setItem('pokiza_meds', JSON.stringify(medicines)), [medicines]);
  useEffect(() => localStorage.setItem('pokiza_shop', JSON.stringify(shopping)), [shopping]);
  useEffect(() => localStorage.setItem('pokiza_reminders', JSON.stringify(reminders)), [reminders]);

  const [value, setValue] = useState('');
  const [extra, setExtra] = useState('');

  const add = (setter, list, item) => {
    setter([...list, { id: Date.now(), ...item }]);
    setValue('');
    setExtra('');
  };

  const remove = (setter, list, id) =>
    setter(list.filter(x => x.id !== id));

  const edit = (setter, list, item) => {
    const name = prompt('Yangi nomini kiriting:', item.name || item.title);
    if (name && name.trim()) {
      setter(list.map(x => x.id === item.id
        ? { ...x, name: name.trim(), title: name.trim() }
        : x));
    }
  };

  const today = new Date().toLocaleDateString('uz-UZ', {
    day: 'numeric', month: 'long', weekday: 'long'
  });

  const nav = [
    ['home', '🏡', 'Bosh sahifa'],
    ['tasks', '🧹', 'Uy ishlari'],
    ['children', '👶', 'Bolalar'],
    ['sewing', '🧵', 'Tikuvchilik'],
    ['shopping', '🛒', 'Xaridlar'],
    ['reminders', '🔔', 'Eslatmalar']
  ];

  const list = (items, setter, completedKey) => items.map(item => (
    <div className="item" key={item.id}>
      <div className="item-info">
        <strong>{item.name || item.title}</strong>
        {item.detail && <small>{item.detail}</small>}
        {item.quantity && <small>Miqdor: {item.quantity}</small>}
        {item.due && <small>Muddat: {item.due}</small>}
        {item[completedKey] !== undefined && (
          <small>{item[completedKey] ? '✅ Bajarildi' : '⏳ Kutilmoqda'}</small>
        )}
      </div>
      <div className="actions">
        {completedKey && (
          <button onClick={() => setter(items.map(x =>
            x.id === item.id ? { ...x, [completedKey]: !x[completedKey] } : x
          ))}>✓</button>
        )}
        <button onClick={() => edit(setter, items, item)}>✎</button>
        <button onClick={() => remove(setter, items, item.id)}>×</button>
      </div>
    </div>
  ));

  const field = (placeholder, val, setter) => (
    <input placeholder={placeholder} value={val}
      onChange={e => setter(e.target.value)} />
  );

  const section = (title, subtitle, content) => (
    <div className="section">
      <h2>{title}</h2>
      <p className="muted">{subtitle}</p>
      {content}
    </div>
  );

  return (
    <div className="app">
      <header>
        <div className="brand">🌸 Pokizabonu</div>
        <div className="date">{today}</div>
        <p>Uyingizga fayz, kuningizga baraka!</p>
      </header>

      <main>
        {page === 'home' && <>
          <h2>Assalomu alaykum! 💗</h2>
          <p className="muted">Bugungi ishlaringizni mehr bilan rejalashtiring.</p>
          <div className="stats">
            <div><strong>{tasks.length}</strong><span>Uy ishlari</span></div>
            <div><strong>{orders.length}</strong><span>Buyurtmalar</span></div>
            <div><strong>{reminders.length}</strong><span>Eslatmalar</span></div>
          </div>
          <div className="welcome">
            <h3>Bugungi rejalaringiz 🌷</h3>
            {tasks.filter(t => !t.done).slice(0, 5).map(t =>
              <p key={t.id}>• {t.title}</p>)}
            {tasks.filter(t => !t.done).length === 0 &&
              <p>Hozircha bajarilishi kerak bo‘lgan ish yo‘q.</p>}
          </div>
          <div className="welcome">
            <h3>Pokizabonu imkoniyatlari</h3>
            <p>🧹 Uy ishlarini rejalashtiring</p>
            <p>👶 Bolalar dorilarini qayd eting</p>
            <p>🧵 Tikuv buyurtmalarini hisoblang</p>
            <p>🛒 Xaridlar ro‘yxatini tuzing</p>
            <p>🔔 Muhim ishlarni esdan chiqarmang</p>
          </div>
        </>}

        {page === 'tasks' && section('🧹 Uy ishlari', 'Bajarilgan va bajarilishi kerak bo‘lgan ishlar', <>
          {field('Yangi ish nomi...', value, setValue)}
          <button className="add" onClick={() => value.trim() && add(setTasks, tasks, { title: value.trim(), done: false })}>+ Ish qo‘shish</button>
          {list(tasks, setTasks, 'done')}
        </>)}

        {page === 'children' && section('👶 Bolalar va dorilar', 'Farzandlar va dori ichish tarixini yuriting', <>
          <h3>Farzand qo‘shish</h3>
          {field('Farzand ismi...', value, setValue)}
          <button className="add" onClick={() => value.trim() && add(setChildren, children, { name: value.trim() })}>+ Farzand qo‘shish</button>
          {list(children, setChildren)}
          <h3>Dori qaydi</h3>
          {field('Dori nomi...', extra, setExtra)}
          <button className="add" onClick={() => extra.trim() && add(setMedicines, medicines, { name: extra.trim(), detail: new Date().toLocaleString('uz-UZ'), taken: false })}>+ Dori qo‘shish</button>
          {list(medicines, setMedicines, 'taken')}
          <p className="note">Dori miqdori va qabul qilish vaqtini shifokor ko‘rsatmasiga muvofiq belgilang. Bu bo‘lim hozircha qayd yuritish uchun.</p>
        </>)}

        {page === 'sewing' && section('🧵 Tikuvchilik', 'Buyurtmalar, ish hajmi va daromad hisobi', <>
          {field('Nima tikiladi? Masalan: ko‘ylak', value, setValue)}
          {field('Buyurtma soni', extra, setExtra)}
          <button className="add" onClick={() => value.trim() && Number(extra) > 0 && add(setOrders, orders, { name: value.trim(), quantity: Number(extra), completed: 0 })}>+ Buyurtma qo‘shish</button>
          {orders.map(o => <div className="item" key={o.id}>
            <div className="item-info">
              <strong>{o.name}</strong>
              <small>Jami: {o.quantity} dona</small>
              <small>Tikildi: {o.completed} dona</small>
              <small>Qoldi: {o.quantity - o.completed} dona</small>
            </div>
            <div className="actions">
              <button onClick={() => setOrders(orders.map(x => x.id === o.id ? {...x, completed: Math.min(x.quantity, x.completed + 1)} : x))}>+1</button>
              <button onClick={() => edit(setOrders, orders, o)}>✎</button>
              <button onClick={() => remove(setOrders, orders, o.id)}>×</button>
            </div>
          </div>)}
        </>)}

        {page === 'shopping' && section('🛒 Xaridlar', 'Do‘kondan olinadigan mahsulotlar', <>
          {field('Mahsulot nomi...', value, setValue)}
          <button className="add" onClick={() => value.trim() && add(setShopping, shopping, { name: value.trim(), bought: false })}>+ Mahsulot qo‘shish</button>
          {list(shopping, setShopping, 'bought')}
        </>)}

        {page === 'reminders' && section('🔔 Eslatmalar', 'Muhim ishlaringizni yozib qo‘ying', <>
          {field('Eslatma matni...', value, setValue)}
          <button className="add" onClick={() => value.trim() && add(setReminders, reminders, { title: value.trim(), done: false })}>+ Eslatma qo‘shish</button>
          {list(reminders, setReminders, 'done')}
          <p className="note">Eslatma ro‘yxati saqlanadi. Telefon budilnigi va avtomatik signal keyingi bosqichda qo‘shiladi.</p>
        </>)}
      </main>

      <nav>
        {nav.map(([id, emoji, label]) =>
          <button className={page === id ? 'active' : ''} key={id}
            onClick={() => { setPage(id); setValue(''); setExtra(''); }}>
            <span>{emoji}</span><small>{label}</small>
          </button>
        )}
      </nav>
      <footer>🌸 Pokizabonu — mehr bilan yaratilgan</footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
