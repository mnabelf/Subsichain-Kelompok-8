const CONTRACT_ADDRESS = "0x7301B47341022864E821e74E04227945646e352a"; 
const CONTRACT_ABI = [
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

// DOM Stats
const totWarga = document.getElementById('totWarga');
const totPangkalan = document.getElementById('totPangkalan');
const totLPG = document.getElementById('totLPG');
const totRupiah = document.getElementById('totRupiah');

// DOM Inputs
const nikRegInput = document.getElementById('nikRegInput');
const walletRegInput = document.getElementById('walletRegInput');
const regWargaBtn = document.getElementById('regWargaBtn');

const nikQuotaInput = document.getElementById('nikQuotaInput');
const quotaAmountInput = document.getElementById('quotaAmountInput');
const allocateBtn = document.getElementById('allocateBtn');

const merchantWalletInput = document.getElementById('merchantWalletInput');
const zoneInput = document.getElementById('zoneInput');
const regMerchantBtn = document.getElementById('regMerchantBtn');

// ==========================================
// 1. FUNGSI LOGIN ADMIN
// ==========================================
async function loginAdmin() {
    if (pinInput.value !== "admin123") {
        alert("Password Salah!");
        return;
    }

    if (!window.ethereum) return alert("Install MetaMask!");

    try {
        loginBtn.innerText = "Mengautentikasi...";
        loginBtn.disabled = true;

        await window.ethereum.request({ method: 'eth_requestAccounts' });
        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        currentUserAddress = await signer.getAddress();
        contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

        // Validasi On-Chain: Apakah dompet ini adalah Admin (Owner) kontrak?
        const adminAddress = await contract.admin();
        if (currentUserAddress.toLowerCase() !== adminAddress.toLowerCase()) {
            alert("Akses Ditolak! Dompet MetaMask ini bukan dompet Deployer (Pemerintah).");
            loginBtn.innerText = "Otorisasi & Buka Dasbor";
            loginBtn.disabled = false;
            return;
        }

        // Buka Dasbor
        loginScreen.style.display = "none";
        mainDashboard.style.display = "block";
        walletAddressDisplay.innerText = currentUserAddress;

        // Tarik Statistik Global
        await loadGlobalStats();

    } catch (error) {
        console.error(error);
        alert("Koneksi dibatalkan.");
        loginBtn.innerText = "Otorisasi & Buka Dasbor";
        loginBtn.disabled = false;
    }
}

// ==========================================
// 2. FUNGSI STATISTIK GLOBAL
// ==========================================
async function loadGlobalStats() {
    try {
        // 1. Hitung Total Warga & Pangkalan (Dari jumlah Event Registrasi)
        const wargaEvents = await contract.queryFilter(contract.filters.BeneficiaryRegistered());
        const merchantEvents = await contract.queryFilter(contract.filters.MerchantRegistered());
        totWarga.innerText = wargaEvents.length;
        totPangkalan.innerText = merchantEvents.length;

        // 2. Hitung Total LPG Terjual (Dari Event PurchaseExecuted)
        const purchaseEvents = await contract.queryFilter(contract.filters.PurchaseExecuted());
        let totalGas = 0;
        purchaseEvents.forEach(e => { totalGas += parseInt(e.args.quantity.toString()); });
        totLPG.innerText = `${totalGas} Tabung`;

        // 3. Hitung Total Pencairan (Dari Event ReimbursementClaimed)
        const claimEvents = await contract.queryFilter(contract.filters.ReimbursementClaimed());
        let totalClaimedTokens = 0;
        claimEvents.forEach(e => { totalClaimedTokens += parseInt(e.args.amount.toString()); });
        const totalRupiahCair = totalClaimedTokens * TOKEN_RATE_IDR;
        totRupiah.innerText = `Rp ${totalRupiahCair.toLocaleString('id-ID')}`;

    } catch (error) {
        console.error("Gagal memuat statistik", error);
    }
}

// ==========================================
// 3. FUNGSI PENDAFTARAN (WARGA & PANGKALAN)
// ==========================================
regWargaBtn.addEventListener('click', async () => {
    const rawNIK = nikRegInput.value.trim();
    const wallet = walletRegInput.value.trim();
    if(rawNIK.length < 16 || !wallet) return alert("Data tidak lengkap/valid!");

    try {
        regWargaBtn.innerText = "Memproses...";
        regWargaBtn.disabled = true;

        const nikHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes(rawNIK));
        const tx = await contract.registerBeneficiary(nikHash, "Rumah Tangga", wallet);
        await tx.wait();
        
        alert("Warga terdaftar dengan Hash: " + nikHash);
        nikRegInput.value = ''; walletRegInput.value = '';
        await loadGlobalStats();
    } catch (error) {
        alert("Gagal daftar. Warga mungkin sudah ada.");
    } finally {
        regWargaBtn.innerText = "Hash & Daftarkan";
        regWargaBtn.disabled = false;
    }
});

regMerchantBtn.addEventListener('click', async () => {
    const wallet = merchantWalletInput.value.trim();
    const zone = zoneInput.value.trim();
    if(!wallet || !zone) return alert("Lengkapi data pangkalan!");

    try {
        regMerchantBtn.innerText = "Memproses...";
        regMerchantBtn.disabled = true;

        const tx = await contract.registerMerchant(wallet, zone);
        await tx.wait();
        
        alert("Pangkalan ditambahkan ke Whitelist!");
        merchantWalletInput.value = ''; zoneInput.value = '';
        await loadGlobalStats();
    } catch (error) {
        alert("Gagal mendaftar pangkalan.");
    } finally {
        regMerchantBtn.innerText = "Daftarkan Pangkalan";
        regMerchantBtn.disabled = false;
    }
});

// ==========================================
// 4. FUNGSI ALOKASI KUOTA (VIA NIK SAJA)
// ==========================================
allocateBtn.addEventListener('click', async () => {
    const rawNIK = nikQuotaInput.value.trim();
    const amount = quotaAmountInput.value;

    if (rawNIK.length < 16 || amount <= 0) return alert("Data tidak valid!");

    try {
        allocateBtn.innerText = "Mencari & Mengalokasikan...";
        allocateBtn.disabled = true;

        // 1. Hash NIK input
        const hashedNIK = ethers.utils.keccak256(ethers.utils.toUtf8Bytes(rawNIK));

        // 2. Cari Wallet di Blockchain via Jejak Event BeneficiaryRegistered
        const filter = contract.filters.BeneficiaryRegistered(hashedNIK);
        const events = await contract.queryFilter(filter);

        if (events.length === 0) {
            alert("NIK tidak ditemukan di dalam sistem blockchain!");
            allocateBtn.innerText = "Salurkan Kuota";
            allocateBtn.disabled = false;
            return;
        }

        // 3. Ekstrak Wallet dari event
        const targetWallet = events[0].args.wallet;

        // 4. Eksekusi Smart Contract
        const tx = await contract.allocateMonthlyQuota(targetWallet, amount);
        await tx.wait();

        alert(`Berhasil! ${amount} tabung diberikan ke wallet: ${targetWallet}`);
        nikQuotaInput.value = '';

    } catch (error) {
        console.error(error);
        alert("Gagal mengalokasikan kuota.");
    } finally {
        allocateBtn.innerText = "Salurkan Kuota";
        allocateBtn.disabled = false;
    }
});

// Event Listener Login
loginBtn.addEventListener('click', loginAdmin);