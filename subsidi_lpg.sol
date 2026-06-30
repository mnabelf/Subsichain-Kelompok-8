// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract LPGSubsidy {
    // State Variables
    address public admin;

    struct Beneficiary {
        bool isActive;
        uint256 quotaBalance;
        string category;
        address wallet;
    }

    struct Merchant {
        bool isWhitelisted;
        uint256 tokenBalance;
        string zone;
    }

    // Penyimpanan data on-chain
    mapping(bytes32 => Beneficiary) public beneficiaries; // nikHash -> Data Warga
    mapping(address => bytes32) public walletToNikHash;   // wallet -> nikHash (untuk mempermudah transaksi)
    mapping(address => Merchant) public merchants;        // wallet Pangkalan -> Data Pangkalan

    // Events untuk pelacakan off-chain
    event BeneficiaryRegistered(bytes32 indexed nikHash, address wallet);
    event QuotaAllocated(address indexed wallet, uint256 amount);
    event MerchantRegistered(address indexed merchantWallet, string zone);
    event PurchaseExecuted(address indexed buyer, address indexed merchant, uint256 quantity);
    event ReimbursementClaimed(address indexed merchant, uint256 amount);

    // Keamanan: Hanya admin (pemerintah) yang bisa memanggil fungsi tertentu
    modifier onlyOwner() {
        require(msg.sender == admin, "Hanya Administrator yang diizinkan!");
        _;
    }

    // Konstruktor dijalankan sekali saat kontrak di-deploy
    constructor() {
        admin = msg.sender; // Akun MetaMask yang mendeploy otomatis menjadi admin
    }

    // 1. Fungsi Mendaftarkan Warga (Write)
    function registerBeneficiary(bytes32 _nikHash, string memory _category, address _wallet) public onlyOwner {
        require(!beneficiaries[_nikHash].isActive, "Warga sudah terdaftar!");
        
        beneficiaries[_nikHash] = Beneficiary({
            isActive: true,
            quotaBalance: 0,
            category: _category,
            wallet: _wallet
        });
        
        walletToNikHash[_wallet] = _nikHash;
        emit BeneficiaryRegistered(_nikHash, _wallet);
    }

    // 2. Fungsi Alokasi Kuota Bulanan (Update)
    function allocateMonthlyQuota(address _wallet, uint256 _amount) public onlyOwner {
        bytes32 nikHash = walletToNikHash[_wallet];
        require(beneficiaries[nikHash].isActive, "Warga tidak aktif atau tidak ditemukan!");
        
        beneficiaries[nikHash].quotaBalance += _amount;
        emit QuotaAllocated(_wallet, _amount);
    }

    // 3. Fungsi Mendaftarkan Pangkalan ke Whitelist (Write)
    function registerMerchant(address _merchantWallet, string memory _zone) public onlyOwner {
        require(!merchants[_merchantWallet].isWhitelisted, "Pangkalan sudah terdaftar!");
        
        merchants[_merchantWallet] = Merchant({
            isWhitelisted: true,
            tokenBalance: 0,
            zone: _zone
        });
        
        emit MerchantRegistered(_merchantWallet, _zone);
    }

    // 4. Fungsi Pembelian LPG oleh Warga di Pangkalan (Transaksi Utama)
    function processSubsidizedPurchase(address _merchantWallet, uint256 _quantity) public {
        bytes32 nikHash = walletToNikHash[msg.sender];
        
        require(beneficiaries[nikHash].isActive, "Anda bukan penerima subsidi aktif!");
        require(beneficiaries[nikHash].quotaBalance >= _quantity, "Kuota LPG Anda tidak mencukupi!");
        require(merchants[_merchantWallet].isWhitelisted, "Pangkalan tidak resmi!");

        // Eksekusi pemindahan kuota
        beneficiaries[nikHash].quotaBalance -= _quantity;
        merchants[_merchantWallet].tokenBalance += _quantity;

        emit PurchaseExecuted(msg.sender, _merchantWallet, _quantity);
    }

    // 5. Fungsi Rekonsiliasi / Klaim Dana oleh Pangkalan (Burn Token)
    function claimSubsidyReimbursement(uint256 _claimAmount) public {
        require(merchants[msg.sender].isWhitelisted, "Pangkalan tidak terdaftar!");
        require(merchants[msg.sender].tokenBalance >= _claimAmount, "Token tidak mencukupi untuk diklaim!");

        // Pembakaran (burn) token pangkalan agar tidak bisa double spending
        merchants[msg.sender].tokenBalance -= _claimAmount;

        // Memicu event agar sistem perbankan off-chain memproses transfer fiat
        emit ReimbursementClaimed(msg.sender, _claimAmount);
    }
}