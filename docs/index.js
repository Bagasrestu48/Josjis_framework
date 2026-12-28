import React from 'react';

// Semua gambar di static/img/ otomatis terbaca
const semua = require.context(
  '@site/static/img',
  true,
  /\.(png|jpe?g|gif|webp|svg)$/i,
);

// Abaikan huruf besar/kecil, spasi, _, -, dan ekstensi
const rapikan = (nama) =>
  nama.toLowerCase().replace(/\.(png|jpe?g|gif|webp|svg)$/, '').replace(/[\s_\-–]+/g, '');

// Pemakaian:
//   <Gambar job="devops" />                      semua gambar di folder
//   <Gambar job="devops" file="trello.png" />    satu gambar
export default function Gambar({job = 'devops', file, caption, width = '100%'}) {
  const folder = job === 'ui' ? 'ui_ux' : job;

  const isiFolder = semua
    .keys()
    .filter((k) => k.startsWith(`./${folder}/`))
    .sort((a, b) => a.localeCompare(b, undefined, {numeric: true}));

  const dipilih = file
    ? isiFolder.filter((k) => rapikan(k.split('/').pop()) === rapikan(file)).slice(0, 1)
    : isiFolder;

  if (dipilih.length === 0) {
    return (
      <p style={{padding: '1rem', border: '2px dashed #d33', color: '#d33'}}>
        Gambar tidak ditemukan: static/img/{folder}/{file || ''}
      </p>
    );
  }

  return (
    <>
      {dipilih.map((k) => {
        const modul = semua(k);
        const judul =
          caption || k.split('/').pop().replace(/\.\w+$/, '').replace(/_/g, ' ');
        return (
          <figure key={k} style={{margin: '1.5rem 0', textAlign: 'center'}}>
            <img
              src={modul.default || modul}
              alt={judul}
              style={{
                maxWidth: width,
                width: '100%',
                border: '1px solid #ccc',
                borderRadius: '8px',
              }}
            />
            {(caption || !file) && (
              <figcaption style={{marginTop: '0.5rem', fontSize: '0.9rem', opacity: 0.8}}>
                {judul}
              </figcaption>
            )}
          </figure>
        );
      })}
    </>
  );
}