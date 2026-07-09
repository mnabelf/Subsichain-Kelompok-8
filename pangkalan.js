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

// Konversi: 1 Token LPG = Rp 20.000
const TOKEN_RATE_IDR = 20000;

let provider;
let signer;
let contract;
let currentUserAddress;

// DOM Elements
const loginScreen = document.getElementById('loginScreen');
const mainDashboard = document.getElementById('mainDashboard');
const pinInput = document.getElementById('pinInput');
const loginBtn = document.getElementById('loginBtn');

const walletAddressDisplay = document.getElementById('walletAddressDisplay');
const tokenBalanceEl = document.getElementById('tokenBalance');
const rupiahBalanceEl = document.getElementById('rupiahBalance');
const claimAmountInput = document.getElementById('claimAmount');
const claimBtn = document.getElementById('claimBtn');
const qrcodeContainer = document.getElementById('qrcode');

const purchaseHistoryList = document.getElementById('purchaseHistoryList');
const claimHistoryList = document.getElementById('claimHistoryList');

// ==========================================
// 1. FUNGSI LOGIN DUMMY PANGKALAN
// ==========================================
async function loginPangkalan() {
    const pin = pinInput.value;
    
    // Validasi PIN Dummy
    if (pin !== "12345") {
        alert("PIN Salah! Masukkan 12345 untuk keperluan demo.");
        return;
    }

    if (!window.ethereum) {
        alert("Install MetaMask terlebih dahulu!");
        return;
    }

    try {
        loginBtn.innerText = "Mengamankan Koneksi...";
        loginBtn.disabled = true;

        // Koneksi Web3
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        currentUserAddress = await signer.getAddress();
        contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

        // Verifikasi apakah dompet ini benar-benar ada di Whitelist Pangkalan
        const merchantData = await contract.merchants(currentUserAddress);
        if (!merchantData.isWhitelisted) {
            alert("Akses Ditolak! Dompet ini bukan pangkalan resmi yang terdaftar.");
            loginBtn.innerText = "Otorisasi & Buka Dasbor";
            loginBtn.disabled = false;
            return;
        }

        // Beralih Layar ke Dasbor
        loginScreen.style.display = "none";
        mainDashboard.style.display = "block";
        walletAddressDisplay.innerText = `${currentUserAddress}`;

        // Buat QR Code
        qrcodeContainer.innerHTML = "";
        new QRCode(qrcodeContainer, {
            text: currentUserAddress,
            width: 160,
            height: 160,
            colorDark : "#2c3e50",
            colorLight : "#ffffff",
            correctLevel : QRCode.CorrectLevel.H
        });

        // Tarik Data
        await updateBalances();
        await fetchHistories();

    } catch (error) {
        console.error("Login gagal:", error);
        alert("Koneksi MetaMask dibatalkan.");
        loginBtn.innerText = "Otorisasi & Buka Dasbor";
        loginBtn.disabled = false;
    }
}

// ==========================================
// 2. FUNGSI UPDATE SALDO & RUPIAH
// ==========================================
async function updateBalances() {
    try {
        const merchantData = await contract.merchants(currentUserAddress);
        const tokens = merchantData.tokenBalance;
        
        // Kalkulasi ke Rupiah
        const totalRupiah = tokens * TOKEN_RATE_IDR;

        // Tampilkan ke UI dengan format Rupiah yang rapi
        tokenBalanceEl.innerHTML = `${tokens} <span>Token LPG</span>`;
        rupiahBalanceEl.innerText = `Estimasi: Rp ${totalRupiah.toLocaleString('id-ID')}`;
        
    } catch (error) {
        console.error("Gagal baca saldo:", error);
    }
}

// ==========================================
// 3. FUNGSI PENARIKAN HISTORI (EVENT LOGS)
// ==========================================
async function fetchHistories() {
    try {
        // --- A. Riwayat Penjualan (Token Masuk) ---
        // Filter event PurchaseExecuted di mana Pangkalan = currentUserAddress
        const purchaseFilter = contract.filters.PurchaseExecuted(null, currentUserAddress);
        const purchaseEvents = await contract.queryFilter(purchaseFilter);
        
        let purchaseHTML = "";
        for (let i = purchaseEvents.length - 1; i >= 0; i--) {
            const event = purchaseEvents[i];
            const buyerAddress = event.args.buyer;
            const qty = event.args.quantity.toString();
            
            const block = await event.getBlock();
            const dateStr = new Date(block.timestamp * 1000).toLocaleString('id-ID', {day: 'numeric', month: 'short', hour: '2-digit', minute:'2-digit'});

            purchaseHTML += `
                <div class="history-item">
                    <div class="history-details">
                        <div class="history-title">Pembeli: ${buyerAddress.substring(0,8)}...</div>
                        <div class="history-time">${dateStr} WIB</div>
                    </div>
                    <div class="history-amount" style="color: #0ba360;">+ ${qty} Token</div>
                </div>`;
        }
        purchaseHistoryList.innerHTML = purchaseHTML || '<div style="text-align: center; color: #94a3b8; font-size: 0.9rem;">Belum ada penjualan</div>';

        // --- B. Riwayat Pencairan (Burn Token Keluar) ---
        // Filter event ReimbursementClaimed di mana Pangkalan = currentUserAddress
        const claimFilter = contract.filters.ReimbursementClaimed(currentUserAddress);
        const claimEvents = await contract.queryFilter(claimFilter);

        let claimHTML = "";
        for (let i = claimEvents.length - 1; i >= 0; i--) {
            const event = claimEvents[i];
            const qtyClaimed = event.args.amount.toString();
            const rupiahClaimed = (qtyClaimed * TOKEN_RATE_IDR).toLocaleString('id-ID');
            
            const block = await event.getBlock();
            const dateStr = new Date(block.timestamp * 1000).toLocaleString('id-ID', {day: 'numeric', month: 'short', hour: '2-digit', minute:'2-digit'});

            claimHTML += `
                <div class="history-item">
                    <div class="history-details">
                        <div class="history-title">Pencairan Bank</div>
                        <div class="history-time">${dateStr} WIB</div>
                    </div>
                    <div class="history-amount" style="color: #d35400;">
                        - ${qtyClaimed} Token<br>
                        <span style="font-size:0.8rem; color:#718096;">(Rp ${rupiahClaimed})</span>
                    </div>
                </div>`;
        }
        claimHistoryList.innerHTML = claimHTML || '<div style="text-align: center; color: #94a3b8; font-size: 0.9rem;">Belum ada pencairan</div>';

    } catch (error) {
        console.error("Gagal menarik histori:", error);
    }
}

// ==========================================
// 4. FUNGSI PENCAIRAN (KLAIM SUBSIDI)
// ==========================================
claimBtn.addEventListener('click', async () => {
    const amount = claimAmountInput.value;
    
    if (amount <= 0) return alert("Minimal klaim 1 Token!");

    try {
        claimBtn.innerText = "Memproses Pencairan...";
        claimBtn.disabled = true;

        const tx = await contract.claimSubsidyReimbursement(amount);
        await tx.wait();
        
        alert(`Klaim Berhasil!\n${amount} Token telah dibakar (Burn) dan instruksi transfer Rp ${(amount * TOKEN_RATE_IDR).toLocaleString('id-ID')} telah dikirim ke Bank.`);
        
        // Segarkan data
        claimAmountInput.value = 1;
        await updateBalances();
        await fetchHistories();

    } catch (error) {
        console.error("Klaim gagal:", error);
        alert("Gagal mencairkan. Pastikan token Anda cukup.");
    } finally {
        claimBtn.innerText = "Cairkan ke Rupiah (Burn Token)";
        claimBtn.disabled = false;
    }
});

// Pasang Event Listener Login
loginBtn.addEventListener('click', loginPangkalan);