const CONTRACT_ADDRESS = "0x7301B47341022864E821e74E04227945646e352a"; 
const CONTRACT_ABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "bytes32",
				"name": "nikHash",
				"type": "bytes32"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			}
		],
		"name": "BeneficiaryRegistered",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "merchantWallet",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "zone",
				"type": "string"
			}
		],
		"name": "MerchantRegistered",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "buyer",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "merchant",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "quantity",
				"type": "uint256"
			}
		],
		"name": "PurchaseExecuted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "QuotaAllocated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "merchant",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "ReimbursementClaimed",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "admin",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_wallet",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_amount",
				"type": "uint256"
			}
		],
		"name": "allocateMonthlyQuota",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"name": "beneficiaries",
		"outputs": [
			{
				"internalType": "bool",
				"name": "isActive",
				"type": "bool"
			},
			{
				"internalType": "uint256",
				"name": "quotaBalance",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "category",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "wallet",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_claimAmount",
				"type": "uint256"
			}
		],
		"name": "claimSubsidyReimbursement",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "merchants",
		"outputs": [
			{
				"internalType": "bool",
				"name": "isWhitelisted",
				"type": "bool"
			},
			{
				"internalType": "uint256",
				"name": "tokenBalance",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "zone",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_merchantWallet",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "_quantity",
				"type": "uint256"
			}
		],
		"name": "processSubsidizedPurchase",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32",
				"name": "_nikHash",
				"type": "bytes32"
			},
			{
				"internalType": "string",
				"name": "_category",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "_wallet",
				"type": "address"
			}
		],
		"name": "registerBeneficiary",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_merchantWallet",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "_zone",
				"type": "string"
			}
		],
		"name": "registerMerchant",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "walletToNikHash",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

let provider;
let signer;
let contract;
let currentUserAddress;

// DOM Elements
const loginScreen = document.getElementById('loginScreen');
const mainDashboard = document.getElementById('mainDashboard');
const nikLoginInput = document.getElementById('nikLoginInput');
const loginBtn = document.getElementById('loginBtn');

const walletAddressDisplay = document.getElementById('walletAddressDisplay');
const quotaBalanceEl = document.getElementById('quotaBalance');
const historyList = document.getElementById('historyList');

const qrUpload = document.getElementById('qrUpload');
const merchantAddressInput = document.getElementById('merchantAddress');
const buyAmountInput = document.getElementById('buyAmount');
const buyBtn = document.getElementById('buyBtn');
const html5QrCode = new Html5Qrcode("reader");

// ==========================================
// 1. FUNGSI LOGIN DENGAN NIK
// ==========================================
async function loginWithNIK() {
    const rawNIK = nikLoginInput.value.trim();
    
    if (rawNIK.length < 16) {
        alert("NIK harus 16 digit!");
        return;
    }

    if (!window.ethereum) {
        alert("Install MetaMask terlebih dahulu!");
        return;
    }

    try {
        loginBtn.innerText = "Memverifikasi...";
        loginBtn.disabled = true;

        // 1. Koneksi MetaMask
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        currentUserAddress = await signer.getAddress();
        contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

        // 2. Hash NIK yang diinput
        const hashedNIK = ethers.utils.keccak256(ethers.utils.toUtf8Bytes(rawNIK));

        // 3. Validasi ke Blockchain
        const beneficiaryData = await contract.beneficiaries(hashedNIK);
        
        if (beneficiaryData.isActive) {
            // Cek apakah wallet yang connect sama dengan yang didaftarkan (Opsional untuk keamanan extra)
            // Lanjut ke Dashboard
            loginScreen.style.display = "none";
            mainDashboard.style.display = "block";
            
            walletAddressDisplay.innerText = `${currentUserAddress.substring(0,6)}...${currentUserAddress.substring(38)}`;
            
            // Tarik Data
            await updateQuota(hashedNIK);
            await fetchTransactionHistory();
        } else {
            alert("NIK belum terdaftar sebagai penerima subsidi!");
            loginBtn.innerText = "Masuk / Hubungkan Wallet";
            loginBtn.disabled = false;
        }

    } catch (error) {
        console.error(error);
        alert("Terjadi kesalahan saat koneksi.");
        loginBtn.innerText = "Masuk / Hubungkan Wallet";
        loginBtn.disabled = false;
    }
}

// ==========================================
// 2. FUNGSI UPDATE KUOTA & HISTORI
// ==========================================
async function updateQuota(hashedNIK) {
    try {
        const data = await contract.beneficiaries(hashedNIK);
        quotaBalanceEl.innerHTML = `${data.quotaBalance} <span>Tabung</span>`;
    } catch (error) {
        console.error("Gagal baca kuota", error);
    }
}

// FITUR BARU: Menarik riwayat transaksi spesifik milik warga ini
async function fetchTransactionHistory() {
    try {
        // Query Event "PurchaseExecuted" di mana argumen pertama (buyer) adalah wallet warga yang login
        const filter = contract.filters.PurchaseExecuted(currentUserAddress);
        const events = await contract.queryFilter(filter);
        
        if (events.length === 0) {
            historyList.innerHTML = '<div style="text-align: center; color: #94a3b8; font-size: 0.9rem;">Belum ada transaksi</div>';
            return;
        }

        let historyHTML = "";

        // Looping event dari yang paling baru (reverse)
        for (let i = events.length - 1; i >= 0; i--) {
            const event = events[i];
            const merchantWallet = event.args.merchant;
            const qty = event.args.quantity.toString();

            // Ambil waktu transaksi dari block
            const block = await event.getBlock();
            const dateObj = new Date(block.timestamp * 1000);
            const formattedDate = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

            // Ambil data Pangkalan (untuk mendapatkan Zona/Lokasi)
            const merchantData = await contract.merchants(merchantWallet);
            const zoneName = merchantData.zone || "Pangkalan Resmi";

            // Susun HTML
            historyHTML += `
                <div class="history-item">
                    <div class="history-icon">🔥</div>
                    <div class="history-details">
                        <div class="history-title">${zoneName}</div>
                        <div class="history-time">${formattedDate} WIB</div>
                    </div>
                    <div class="history-amount">- ${qty}</div>
                </div>
            `;
        }

        historyList.innerHTML = historyHTML;

    } catch (error) {
        console.error("Gagal tarik histori", error);
        historyList.innerHTML = '<div style="text-align: center; color: #e53e3e; font-size: 0.9rem;">Gagal memuat riwayat</div>';
    }
}

// ==========================================
// 3. FUNGSI PEMBELIAN LPG (SCAN/UPLOAD)
// ==========================================
qrUpload.addEventListener('change', function(e) {
    if (e.target.files.length == 0) return;
    
    const fileLabel = document.querySelector('label[for="qrUpload"]');
    fileLabel.innerText = "Membaca QR...";

    html5QrCode.scanFile(e.target.files[0], false)
    .then(decodedText => {
        merchantAddressInput.value = decodedText;
        fileLabel.innerText = "✅ QR Valid (Ubah)";
        fileLabel.style.borderColor = "#0ba360";
        
        buyBtn.style.display = "block";
    })
    .catch(err => {
        fileLabel.innerText = "❌ Gambar Tidak Valid";
        fileLabel.style.borderColor = "red";
    });
});

buyBtn.addEventListener('click', async () => {
    const merchantWallet = merchantAddressInput.value;
    const qty = buyAmountInput.value;

    try {
        buyBtn.innerText = "Memproses...";
        buyBtn.disabled = true;

        const tx = await contract.processSubsidizedPurchase(merchantWallet, qty);
        await tx.wait();
        
        alert("Berhasil membeli LPG!");
        
        // Sembunyikan tombol lagi
        buyBtn.style.display = "none";
        document.querySelector('label[for="qrUpload"]').innerText = "📷 Buka Kamera / Upload QR";
        
        // Segarkan data
        const hashedNIK = ethers.utils.keccak256(ethers.utils.toUtf8Bytes(nikLoginInput.value.trim()));
        await updateQuota(hashedNIK);
        await fetchTransactionHistory(); // Otomatis nambah di daftar riwayat!

    } catch (error) {
        alert("Transaksi gagal. Pastikan kuota cukup!");
        buyBtn.innerText = "Konfirmasi Beli LPG";
        buyBtn.disabled = false;
    }
});

loginBtn.addEventListener('click', loginWithNIK);