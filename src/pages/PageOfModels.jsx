
import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import ModelViewer from '../ModelViewer';
import { Bookmark } from 'lucide-react';

export default function PageOfModels({ user, setUser }) {
  const [models, setModels] = useState([]);
  const [search, setSearch] = useState('');
  const [sortModels, setSortModels] = useState('default');

  useEffect(() => {
    axios
      .get('/api/models', { params: { search: search || '' } })
      .then((res) => setModels(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.error(err));
  }, [search]);

  const sortedModels = useMemo(()=>{
    if (sortModels === 'default') return models;
    return [...models].sort((a, b) => {
      const titleA = String(a?.title ?? '');
      const titleB = String(b?.title ?? '');
      const cmp = titleA.localeCompare(titleB, undefined, { sensitivity: 'base' });
      return sortModels === 'asc' ? cmp : -cmp;
    });
  }, [models, sortModels]);

  const handleSaveToggle = async (modelId) => {
    const activeUserId = user?.userId ?? user?.id;
    if (!user || !activeUserId) {
      alert('Please log in to save models!');
      return;
    }

    if (!modelId) {
      console.error('Missing modelId for save-model');
      return;
    }

    try {
      const numericModelId = Number(modelId);
      if (!Number.isFinite(numericModelId) || numericModelId <= 0) {
        console.error('Invalid modelId:', modelId);
        return;
      }

      const res = await axios.post(`/api/users/${activeUserId}/save-model`, {
        modelId: numericModelId,
      });

      const serverUser = res.data?.user || {};
      const updatedUser = {
        ...user,
        ...serverUser,
        savedModels: res.data?.savedModels ?? serverUser.savedModels ?? user.savedModels ?? [],
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.error('Save error', err);
    }
  };

  return (
    <div style={{ padding: '20px'}}>
      <div style={{display: 'flex', justifyContent: 'center'}}>
        <input style={{}}
        type="text"
        className="search-input"
        placeholder="Searching..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
        </div>

        <select value={sortModels} onChange={(e)=>(setSortModels(e.target.value))} aria-label='Sort by name'>
            <option value='default'>Sorted: default</option>
            <option value='asc'>Sorted: A-Z</option>
            <option value='desc'>Sorted: Z-A</option>
        </select>

      <div style={{display: 'flex', flexWrap: 'wrap', gap:  '20px'}}>
        {sortedModels.length === 0 ? (
          <h3>No models</h3>
        ) : (
          sortedModels.map((m) => {
            const modelId = m.id;
            const savedList = Array.isArray(user?.savedModels) ? user.savedModels : [];
            const isSaved =
              modelId != null && savedList.some((id) => String(id) === String(modelId));

            return (
              <div key={modelId ?? m.title} className="model-card" style={{ width: '300px' }}>
                <h3
                  style={{
                    margin: '0 0 10px 0',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {m.title}
                </h3>

                <button
                  type="button"
                  onClick={() => handleSaveToggle(modelId)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0 0 10px 0',
                  }}
                >
                  <Bookmark
                    size={24}
                    color={isSaved ? '#3b82f6' : 'gray'}
                    fill={isSaved ? '#3b82f6' : 'none'}
                  />
                </button>

                <div style={{ height: '200px', backgroundColor: '#000', borderRadius: '8px' }}>
                  <ModelViewer url={m.fileUrl} />
                </div>

                <p style={{ fontSize: '14px', color: 'gray' }}>{m.description}</p>

                {modelId != null && (
                  <Link to={`/model/${modelId}`}>
                    <button
                      type="button"
                      style={{
                        width: '100%',
                        background: '#3b82f6',
                        color: 'white',
                        padding: '10px',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                      }}
                    >
                      View model
                    </button>
                  </Link>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}