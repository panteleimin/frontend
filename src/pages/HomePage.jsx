import React from 'react';
import ModelViewer from '../ModelViewer'; 
import { useState } from 'react';
import PageOfModels from './PageOfModels';

const categories = [
  {id: 'all', label: 'All'},
  {id: 'characters', label: 'Characters'},
  {id: 'props', label: 'Props'},
  {id: 'furniture', label: 'Furniture'},
  {id: 'technique', label: 'Technique'},
  {id: 'architecture', label: 'Architecture'},
  {id: 'interior', label: 'Interior'},
  {id: 'exterior', label: 'Exterior'},
  {id: 'others', label: 'Others'}
]

function getInitialUser() {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function HomePage() {

  const [activeCategory, setActiveCategory] = useState('all');
  const [user, setUser] = useState(getInitialUser);
  return (
    <div>
      <div className='hometop'>
        <h2>{'Welcome to 3D Hub!'}</h2>
      </div>
      <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-around', flexWrap: 'nowrap' }}>
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexWrap: 'wrap'}}>
          <div className='cardhome'>
            <h2>The site is designed for posting 3D models.</h2>
          </div>
          <div className='cardhome'>
            <h2>The site is available in an early</h2>
            <h2>version, not to judge strictly.</h2>
          </div>
        </div>
        <div style={{ height: '500px', borderRadius: '8px' }}>
          <ModelViewer url="/mainmodel/Meshy_AI_Prismatic_Crystal_Dra_0513165102_texture.glb" />        </div>
      </div>
      <div className = "nav-pages">
        <span style={{fontWeight: 'bold'}}>Categories: </span>
        {categories.map((category)=>(
          <button onClick={() => setActiveCategory(category.id)} key={category.id}
          style={{fontSize: '20px', borderRadius: '40px',background: activeCategory === category.id ? 'black' : 'transparent'}}>
            {category.label}</button>
        ))}
      </div>
      <PageOfModels user={user} setUser={setUser} />
    </div>
  );
}