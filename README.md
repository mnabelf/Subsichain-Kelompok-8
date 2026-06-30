# ⛽ SubsiChain - Sistem Subsidi LPG Berbasis Blockchain

# **https://subsichain.vercel.app/**

![Solidity](https://img.shields.io/badge/Solidity-%23363636.svg?style=for-the-badge&logo=solidity&logoColor=white)
![Ethereum](https://img.shields.io/badge/Ethereum-3C3C3D?style=for-the-badge&logo=Ethereum&logoColor=white)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

SubsiChain adalah *Decentralized Application* (dApp) yang dirancang untuk memastikan penyaluran subsidi LPG 3Kg tepat sasaran, transparan, dan bebas manipulasi (Single Source of Truth). Proyek ini dibangun di atas jaringan **Ethereum (Sepolia Testnet)** untuk memenuhi tugas Ujian Akhir Semester (UAS) mata kuliah Teknologi Blockchain.

---

## 👥 Kelompok 8 - S1 Sistem Informasi (ITPLN)
* **Muhammad Nabel Fathahillah** (202332125) - *Blockchain Architect & Frontend*
* **Rakha Nugroho** (202332122)
* **Liza Maharani** (202332106)
* **Keisya Aura Adziqa** (202332123)

**Dosen Pengampu:** Riani Saputri Abadi, ST., M.Kom

---

## ✨ Fitur Utama (Role-Based dApp)

Sistem ini memisahkan otorisasi menjadi 3 entitas utama:

### 1. 💻 Dasbor Administrator (Pemerintah/Pertamina)
* **Off-Chain NIK Hashing:** Pelindungan privasi data warga. NIK asli warga tidak pernah disimpan di blockchain. NIK di-hash menggunakan algoritma *Keccak-256* secara lokal sebelum dikirim ke jaringan.
* **Whitelist Pangkalan:** Hanya mendaftarkan agen resmi ke dalam ekosistem.
* **Injeksi Kuota Otomatis:** Menyalurkan kuota LPG bulanan hanya dengan mencari NIK penerima.
* **Database Transparansi Global:** Menarik jejak *Event Logs* dari blockchain untuk memantau total LPG terjual dan subsidi yang dicairkan secara *real-time*.

### 2. 🏪 Dasbor Pangkalan (Agen Resmi)
* **Auto-Generate QR Code:** Pangkalan dapat menampilkan QR Code dari alamat *wallet*-nya untuk di-scan oleh warga.
* **Konversi Rupiah Otomatis:** Perhitungan estimasi pencairan token ke Rupiah secara *real-time* tanpa membebani biaya *gas*.
* **Pencairan / Burn Token:** Mencegah *double-spending* dengan membakar token yang sudah diklaim ke bank.

### 3. 📱 Aplikasi Warga (Penerima Subsidi)
* **Login berbasis NIK:** Otentikasi mulus menggunakan NIK yang divalidasi silang dengan dompet MetaMask.
* **Point of Sales (Scan QR):** Warga dapat membeli LPG dengan memindai gambar QR Code pangkalan secara langsung.
* **Riwayat Transaksi Pribadi:** Mencatat setiap transaksi (waktu, lokasi, dan jumlah tabung) sebagai struk permanen di buku besar.

---

## 🛠️ Teknologi & Arsitektur
* **Smart Contract:** Solidity `^0.8.0`
* **Network:** Sepolia Testnet
* **Frontend:** HTML5, Vanilla CSS, Vanilla JavaScript
* **Web3 Integration:** Ethers.js (v5.7.2)
* **QR Scanner:** HTML5-QRCode
* **Wallet:** MetaMask

---

## 🚀 Panduan Instalasi & Menjalankan Aplikasi

**https://subsichain.vercel.app/**
* **Buka Link di atas**
* **Pastikan browser Anda sudah terinstal ekstensi MetaMask dan terhubung ke jaringan Sepolia.**
* **Anda membutuhkan koin Sepolia ETH untuk biaya gas fee transaksi (bisa diklaim melalui Sepolia Faucet).**

## 📄 Struktur Smart Contract (LPGSubsidy.sol)
* **Kontrak mengimplementasikan modifier onlyOwner untuk menjaga keamanan fungsi strategis.**
* **Menggunakan mapping untuk menautkan hash NIK dengan struktur data warga (Beneficiary), serta mendaftar agen resmi (Merchant).**
* **Mencetak events seperti PurchaseExecuted dan ReimbursementClaimed untuk kebutuhan rekam jejak yang hemat gas.**
