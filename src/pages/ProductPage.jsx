import Api from "../api/Index"; // Import konfigurasi API (axios instance)
import React, { useEffect, useState } from 'react' // Import React hooks (useState, useEffect)

const ProductPage = () => {
    // React hook untuk membuat state
const [product, setProduct] = useState([]);  
// product → variabel state untuk menyimpan daftar produk (default: array kosong)
// setProduct → fungsi untuk mengubah isi state "product"

// Fungsi async untuk ambil data produk dari API
const getProduct = async () => {  
    await Api.get('/products')   // Lakukan request GET ke endpoint "/products"
        .then(response => {  
            setProduct(response.data);  
            // Jika sukses, data dari API disimpan ke state "product"
            // response.data biasanya berupa array daftar produk
            // console.log(response.data); // Bisa dipakai debug
        })
        .catch(error => {  
            console.log(error);  
            // Jika gagal (misalnya server error / tidak ada koneksi), tampilkan error di console
        });

    // Catatan:
    // Dengan "await", React menunggu sampai Api.get() selesai dulu baru lanjut eksekusi baris berikutnya.
    // Tanpa "await", baris setelah Api.get() bisa jalan duluan meskipun data belum didapat.
};


// Hook useEffect → dijalankan setelah komponen pertama kali dirender
useEffect(() => {
    getProduct();   // Panggil fungsi getProduct untuk ambil data produk dari API
}, []);  
// [] → dependency kosong, artinya useEffect hanya jalan sekali (sama seperti componentDidMount di class component)


    return (
        <div className="container py-5"> {/* Container Bootstrap dengan padding vertical */}
            <h1 className="text-center mb-5 fw-bold">Daftar Produk</h1> {/* Judul halaman */}

            {product.length > 0 ? ( // Jika ada data produk
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4"> 
                    {/* Grid responsif: 1 kolom di mobile, 2 di sm, 3 di md, 4 di lg */}
                    
                    {product.map(item => ( // Looping data produk
                        <div className="col" key={item.id}> {/* Setiap produk ada di dalam col */}
                            <div className="card h-100 shadow-sm border-0 rounded-3"> {/* Card Bootstrap */}
                                
                                <img
                                    src={item.image} // Gambar produk
                                    alt={item.title} // Alt text
                                    className="card-img-top" // Styling Bootstrap
                                    style={{ height: "220px", objectFit: "contain", padding: "10px" }} // Ukuran gambar
                                />

                                <div className="card-body text-center"> {/* Bagian isi card */}
                                    <h5 className="card-title fw-bold">{item.title}</h5> {/* Nama produk */}
                                    <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                                        {item.description.substring(0, 60)}... {/* Deskripsi dipotong 60 karakter */}
                                    </p>
                                    <p className="fw-bold text-primary">Price: ${item.price}</p> {/* Harga produk */}
                                    <button className="btn btn-sm btn-outline-primary"> {/* Tombol beli */}
                                        Beli Sekarang
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-center text-muted">Maaf produk tidak tersedia</p> // Jika data kosong
            )}
        </div>
    )
}

export default ProductPage; // Export component agar bisa dipakai di halaman lain
