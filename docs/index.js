import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Semua foto bukti disimpan di: static/img/devops/
// Ganti nama folder ini kalau job/perannya berbeda (misalnya 'backend').
const FOLDER = '/img/devops/';

// Pemakaian di development-log.md:
// <Gambar file="p12-docker-ps.png" caption="Container berjalan" />
export default function Gambar({file, caption, width = '100%'}) {
  const url = useBaseUrl(FOLDER + file);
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