import React from 'react';
import ModelViewer from '../ModelViewer'; 
import { useState } from 'react';

export default function HomePage() {

  const [activeCategory, setActiveCategory] = useState('all');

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
      <div class = "nav-pages">
        <span style={{color: 'White', marginRight: '20px', marginLeft: '5px'}}>Cattegories: </span>
        <button onClick={setActiveCategory('all')}
        style={{color: white, borderRadius: '40px',background: activeCategory === 'all' ? 'black' : 'trnasparent'}}>All</button>
        <button onClick={setActiveCategory('architecture')}
        style={{color: white, borderRadius: '40px',
        background: activeCategory === 'architecture' ? 'black' : 'trnasparent'}}>Architecture</button>
        <button onClick={setActiveCategory('interior')}
        style={{color: white, borderRadius: '40px',
        background: activeCategory === 'interior' ? 'black' : 'trnasparent'}}>Interior</button>
        <button onClick={setActiveCategory('characters')}
        style={{color: white, borderRadius: '40px',
        background: activeCategory === 'characters' ? 'black' : 'trnasparent'}}>Characters</button>
        <button onClick={setActiveCategory('props')}
        style={{color: white, borderRadius: '40px',
        background: activeCategory === 'props' ? 'black' : 'trnasparent'}}>Props</button></div>
    </div>
  );
}