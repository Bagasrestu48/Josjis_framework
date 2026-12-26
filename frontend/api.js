const API_URL = "http://localhost:3000";

// 1. BERANDA
export const getBeranda = async () => {
    const response = await fetch(`${API_URL}/`, {
        headers: {
            "ngrok-skip-browser-warning": "true"
        }
    });
    return await response.text();
};

// 2. KATALOG SEMUA SEPATU
export const getKatalog = async () => {
    const response = await fetch(`${API_URL}/katalog`, {
        headers: {
            "ngrok-skip-browser-warning": "true"
        }
    } );
    return await response.text();
};

// 3. KATALOG CASUAL
export const getCasual = async () => {
    const response = await fetch(`${API_URL}/katalog/casual`, {
        headers: {
            "ngrok-skip-browser-warning": "true"
        }
    });
    return await response.text();
};

// 4. KATALOG SPORT
export const getSport = async () => {
    const response = await fetch(`${API_URL}/katalog/sport`, {
        headers: {
            "ngrok-skip-browser-warning": "true"
        }
    });
    return await response.text();
};

// 5. DETAIL SEPATU CASUAL
export const getDetailCasual = async (id) => {
    const response = await fetch(`${API_URL}/katalog/casual/detail/${id}`, {
        headers: {
            "ngrok-skip-browser-warning": "true"
        }
    }
    );
    return await response.text();
};

// 6. DETAIL SEPATU SPORT
export const getDetailSport = async (id) => {
    const response = await fetch(
        `${API_URL}/katalog/sport/detail/${id}`, {
            headers: {
                "ngrok-skip-browser-warning": "true"
            }
        }
    );
    return await response.text();
};

// 7. TENTANG KAMI
export const getTentangKami = async () => {
    const response = await fetch(`${API_URL}/tentangkami`, {
        headers: {
            "ngrok-skip-browser-warning": "true"
        }
    });
    return await response.text();
};

// 8. KONTAK
export const getKontak = async () => {
    const response = await fetch(`${API_URL}/kontak`);
    return await response.text();
};