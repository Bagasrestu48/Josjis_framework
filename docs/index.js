import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Foto disimpan di: static/img/<job>/
// Pemakaian: <Gambar job="frontend" file="fe-beranda.png" />
export default function Gambar({job = 'devops', file, caption, width = '100%'}) {
  const url = useBaseUrl(`/img/${job}/${file}`);
  return (
    <div style={{margin: '1.5rem 0', textAlign: 'center'}}>
      <img
        src={url}
        alt={caption || file}
        style={{
          maxWidth: width,
          width: '100%',
          border: '1px solid #ccc',
          borderRadius: '8px',
        }}
      />
      {caption && (
        <p style={{marginTop: '0.5rem', fontSize: '0.9rem', opacity: 0.8}}>
          {caption}
        </p>
      )}
    </div>
  );
}