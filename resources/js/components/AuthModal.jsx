import React, { useState, useEffect, useRef } from 'react';
import {
    X,
    LogOut,
    Camera,
    Save,
    CheckCircle2,
    AlertCircle,
    Loader2,
    Trash2,
    BadgeCheck,
    Eye,
    EyeOff
} from 'lucide-react';
import { getInitials } from '../utils';

// Preset avatar terkurasi untuk profil pengguna
const AVATAR_PRESETS = [
    { label: 'Kurator Gaya', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' },
    { label: 'Desainer Muda', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
    { label: 'Penata Busana', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80' },
    { label: 'Ilustrator Lokal', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80' },
    { label: 'Penata Tekstil', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80' },
    { label: 'Kolektor Gaya', url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80' }
];

const INPUT_CLASS =
    'w-full min-h-[46px] px-3.5 py-2.5 bg-white border border-[#78716c] rounded-lg text-base sm:text-sm text-stone-900 placeholder:text-stone-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] focus-visible:border-[#204a2c]';

const LABEL_CLASS = 'block text-sm font-semibold text-stone-800 mb-1.5';

export default function AuthModal({
    isOpen,
    onClose,
    currentUser,
    onLogin,
    onRegister,
    onSwitchUser,
    onLogout,
    onUpdateProfile,
    initialMode = 'profile'
}) {
    const resolveInitialMode = () => {
        if (currentUser) return 'profile';
        return initialMode === 'register' ? 'register' : 'login';
    };

    const [mode, setMode] = useState(resolveInitialMode);

    // Login form state
    const [identifier, setIdentifier] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [showLoginPassword, setShowLoginPassword] = useState(false);

    // Register form states
    const [regUsername, setRegUsername] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');
    const [showRegPassword, setShowRegPassword] = useState(false);
    const [regNamaLengkap, setRegNamaLengkap] = useState('');
    const [regNoHp, setRegNoHp] = useState('');
    const [regAlamat, setRegAlamat] = useState('');

    // Profile Edit States
    const [editNama, setEditNama] = useState('');
    const [editUsername, setEditUsername] = useState('');
    const [editEmail, setEditEmail] = useState('');
    const [editNoHp, setEditNoHp] = useState('');
    const [editAlamat, setEditAlamat] = useState('');
    const [editFoto, setEditFoto] = useState('');
    const [editPassword, setEditPassword] = useState('');
    const [isAvatarPickerOpen, setIsAvatarPickerOpen] = useState(false);

    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState(null);

    const fileInputRef = useRef(null);
    const cameraInputRef = useRef(null);
    const identifierInputRef = useRef(null);

    // Sinkronkan mode aktif saat modal dibuka atau status user berubah
    useEffect(() => {
        if (isOpen) {
            setStatusMessage(null);
            setShowLoginPassword(false);
            setShowRegPassword(false);
            setMode(currentUser ? 'profile' : (initialMode === 'register' ? 'register' : 'login'));
        }
    }, [isOpen, initialMode, currentUser]);

    // Fokuskan field pertama saat membuka form login untuk kemudahan keyboard
    useEffect(() => {
        if (isOpen && !currentUser && mode === 'login') {
            const timer = setTimeout(() => {
                identifierInputRef.current?.focus();
            }, 60);
            return () => clearTimeout(timer);
        }
    }, [isOpen, currentUser, mode]);

    // Tutup modal dengan tombol Escape (R-32)
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    // Sinkronkan biodata profil saat currentUser berubah
    useEffect(() => {
        if (currentUser) {
            setEditNama(currentUser.nama_lengkap || '');
            setEditUsername(currentUser.username || '');
            setEditEmail(currentUser.email || '');
            setEditNoHp(currentUser.no_hp || '');
            setEditAlamat(currentUser.alamat || '');
            setEditFoto(currentUser.foto || '');
            setEditPassword('');
        }
    }, [currentUser, isOpen]);

    if (!isOpen) return null;

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatusMessage(null);
        try {
            const res = await onLogin(identifier, loginPassword);
            if (res.success) {
                setStatusMessage({ type: 'success', text: res.message || 'Login berhasil!' });
                setTimeout(() => {
                    setMode('profile');
                    setStatusMessage(null);
                }, 700);
            } else {
                setStatusMessage({ type: 'error', text: res.message || 'Username/email atau password salah.' });
            }
        } catch (err) {
            setStatusMessage({
                type: 'error',
                text: err.response?.data?.message || err.message || 'Terjadi kesalahan saat masuk.'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatusMessage(null);
        try {
            const payload = {
                username: regUsername,
                email: regEmail,
                password: regPassword,
                nama_lengkap: regNamaLengkap,
                no_hp: regNoHp,
                alamat: regAlamat,
            };
            const res = await onRegister(payload);
            if (res.success) {
                setStatusMessage({ type: 'success', text: res.message || 'Registrasi berhasil!' });
                setTimeout(() => {
                    setMode('profile');
                    setStatusMessage(null);
                }, 700);
            } else {
                setStatusMessage({ type: 'error', text: res.message || 'Registrasi gagal.' });
            }
        } catch (err) {
            setStatusMessage({
                type: 'error',
                text: err.response?.data?.message || err.message || 'Terjadi kesalahan registrasi.'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        if (!onUpdateProfile) return;

        setLoading(true);
        setStatusMessage(null);

        try {
            const payload = {
                nama_lengkap: editNama,
                username: editUsername,
                email: editEmail,
                no_hp: editNoHp,
                alamat: editAlamat,
                foto: editFoto,
            };
            if (editPassword.trim()) {
                payload.password = editPassword;
            }

            const res = await onUpdateProfile(payload);
            if (res.success) {
                setStatusMessage({ type: 'success', text: res.message || 'Profil Anda berhasil disimpan!' });
                setIsAvatarPickerOpen(false);
                setEditPassword('');
                setTimeout(() => setStatusMessage(null), 3500);
            } else {
                setStatusMessage({ type: 'error', text: res.message || 'Gagal menyimpan profil.' });
            }
        } catch (err) {
            setStatusMessage({
                type: 'error',
                text: err.response?.data?.message || err.message || 'Gagal menyimpan perubahan.'
            });
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        e.target.value = '';

        // Foto kamera HP biasanya besar, jadi diperkecil dulu agar ringan disimpan.
        const reader = new FileReader();
        reader.onerror = () => {
            setStatusMessage({ type: 'error', text: 'Foto tidak bisa dibaca. Coba ambil ulang.' });
        };
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => {
                setStatusMessage({ type: 'error', text: 'File yang dipilih bukan foto yang valid.' });
            };
            img.onload = () => {
                const MAX = 512;
                const scale = Math.min(1, MAX / Math.max(img.width, img.height));
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                setEditFoto(canvas.toDataURL('image/jpeg', 0.85));
                setIsAvatarPickerOpen(false);
                setStatusMessage({ type: 'success', text: 'Foto baru terpilih! Klik "Simpan Perubahan" untuk menyimpan.' });
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    };

    const handleSwitch = async (userId) => {
        setLoading(true);
        setStatusMessage(null);
        await onSwitchUser(userId);
        setLoading(false);
    };

    const handleFillDemoAccount = (demoUsername) => {
        setIdentifier(demoUsername);
        setLoginPassword('password123');
        setStatusMessage(null);
    };

    const headerTitle = currentUser
        ? 'Profil Akun RupaKala'
        : mode === 'register'
        ? 'Buat Akun Baru'
        : 'Masuk ke Akun Anda';

    const headerSubtitle = currentUser
        ? 'Kelola biodata, foto profil, dan alamat pengiriman Anda.'
        : mode === 'register'
        ? 'Simpan ukuran favorit, wishlist, dan lacak pesanan pakaian.'
        : 'Akses keranjang tersimpan, wishlist, dan riwayat pesanan.';

    return (
        <div
            className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/60 backdrop-blur-sm"
            onClick={(e) => {
                if (e.target === e.currentTarget && !loading) {
                    onClose();
                }
            }}
        >
            <div className="min-h-full flex items-start sm:items-center justify-center px-4 py-8 sm:py-12">
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="auth-modal-title"
                    className={`bg-white rounded-2xl w-full shadow-2xl border border-stone-300 overflow-hidden ${
                        currentUser ? 'max-w-xl' : 'max-w-[440px]'
                    }`}
                >
                    {/* Header Modal dengan ruang atas lega */}
                    <div className="px-6 sm:px-8 pt-7 pb-5 bg-[#faf9f6] border-b border-stone-200 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <span className="font-editorial text-xl text-[#204a2c] tracking-tight block leading-none mb-2">
                                RupaKala
                            </span>
                            <h2
                                id="auth-modal-title"
                                className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight leading-snug"
                            >
                                {headerTitle}
                            </h2>
                            <p className="text-sm text-stone-600 mt-1 leading-relaxed">
                                {headerSubtitle}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            aria-label="Tutup jendela akun"
                            className="w-11 h-11 -mr-2 -mt-1 shrink-0 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/70 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                            title="Tutup (Esc)"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Tab Switcher saat belum login */}
                    {!currentUser && (
                        <div
                            role="tablist"
                            aria-label="Pilihan autentikasi"
                            className="grid grid-cols-2 px-6 sm:px-8 bg-[#faf9f6] border-b border-stone-200 gap-6"
                        >
                            <button
                                type="button"
                                role="tab"
                                aria-selected={mode === 'login'}
                                onClick={() => {
                                    setMode('login');
                                    setStatusMessage(null);
                                }}
                                className={`min-h-[44px] py-3 text-sm font-semibold border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] ${
                                    mode === 'login'
                                        ? 'border-[#204a2c] text-stone-900'
                                        : 'border-transparent text-stone-600 hover:text-stone-900'
                                }`}
                            >
                                Masuk
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={mode === 'register'}
                                onClick={() => {
                                    setMode('register');
                                    setStatusMessage(null);
                                }}
                                className={`min-h-[44px] py-3 text-sm font-semibold border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] ${
                                    mode === 'register'
                                        ? 'border-[#204a2c] text-stone-900'
                                        : 'border-transparent text-stone-600 hover:text-stone-900'
                                }`}
                            >
                                Daftar Akun
                            </button>
                        </div>
                    )}

                    {/* Body */}
                    <div className="px-6 sm:px-8 py-6 sm:py-7 space-y-5 bg-white">
                        {/* Status Feedback */}
                        {statusMessage && (
                            <div
                                role={statusMessage.type === 'error' ? 'alert' : 'status'}
                                className={`p-3.5 rounded-lg text-sm flex items-start gap-2.5 border ${
                                    statusMessage.type === 'success'
                                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                        : 'bg-rose-50 text-rose-800 border-rose-300'
                                }`}
                            >
                                {statusMessage.type === 'success' ? (
                                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                                ) : (
                                    <AlertCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                                )}
                                <span className="font-medium leading-snug">{statusMessage.text}</span>
                            </div>
                        )}

                        {/* MODE 1: Profile View & Edit (saat sudah login) */}
                        {currentUser && (
                            <form onSubmit={handleProfileSubmit} className="space-y-5">
                                {/* Avatar Photo Box */}
                                <div className="p-4 sm:p-5 rounded-xl bg-[#faf9f6] border border-stone-300 flex flex-col sm:flex-row items-center gap-4">
                                    <div className="relative shrink-0">
                                        <div className="w-20 h-20 rounded-full overflow-hidden bg-stone-200 border-2 border-white shadow flex items-center justify-center">
                                            {editFoto ? (
                                                <img
                                                    src={editFoto}
                                                    alt={currentUser.nama_lengkap}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <span className="text-2xl font-bold text-stone-800 tracking-wider">
                                                    {getInitials(currentUser.nama_lengkap)}
                                                </span>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => cameraInputRef.current?.click()}
                                            className="absolute -bottom-2 -right-2 w-11 h-11 rounded-full flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                            title="Ambil foto selfie"
                                            aria-label="Ambil foto selfie dengan kamera"
                                        >
                                            <span className="w-8 h-8 rounded-full bg-stone-900 text-white hover:bg-stone-800 flex items-center justify-center shadow transition-colors">
                                                <Camera className="w-4 h-4" />
                                            </span>
                                        </button>
                                    </div>

                                    <div className="min-w-0 flex-1 text-center sm:text-left">
                                        <div className="flex items-center justify-center sm:justify-start gap-1.5">
                                            <h3 className="font-bold text-base text-stone-900 truncate">
                                                {currentUser.nama_lengkap}
                                            </h3>
                                            <BadgeCheck className="w-4 h-4 text-[#204a2c] shrink-0" />
                                        </div>

                                        <p className="text-xs text-stone-600 font-mono mt-0.5">
                                            @{currentUser.username} &bull; ID #{currentUser.id_user}
                                        </p>

                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-3">
                                            <input
                                                type="file"
                                                ref={cameraInputRef}
                                                accept="image/*"
                                                capture="user"
                                                onChange={handleFileUpload}
                                                className="hidden"
                                            />
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                accept="image/*"
                                                onChange={handleFileUpload}
                                                className="hidden"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => fileInputRef.current?.click()}
                                                className="min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#78716c] text-stone-800 hover:bg-stone-100 font-semibold text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                            >
                                                Pilih Foto
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => setIsAvatarPickerOpen(!isAvatarPickerOpen)}
                                                className="min-h-[44px] px-3.5 py-2 rounded-lg bg-white border border-[#78716c] text-stone-800 hover:bg-stone-100 font-semibold text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                            >
                                                Koleksi Avatar
                                            </button>

                                            {editFoto && (
                                                <button
                                                    type="button"
                                                    onClick={() => setEditFoto('')}
                                                    className="w-11 h-11 rounded-lg text-stone-600 hover:text-rose-700 hover:bg-rose-50 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                                    title="Hapus Foto"
                                                    aria-label="Hapus foto profil"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {isAvatarPickerOpen && (
                                    <div className="p-4 rounded-xl bg-[#faf9f6] border border-stone-300 space-y-3">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="font-bold text-stone-900">Pilih Avatar Profil:</span>
                                            <button
                                                type="button"
                                                onClick={() => setIsAvatarPickerOpen(false)}
                                                className="min-h-[36px] px-2 text-stone-700 hover:text-stone-900 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] rounded"
                                            >
                                                Tutup
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                                            {AVATAR_PRESETS.map((p, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => {
                                                        setEditFoto(p.url);
                                                        setIsAvatarPickerOpen(false);
                                                    }}
                                                    className="group flex flex-col items-center gap-1 p-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                                >
                                                    <div
                                                        className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${
                                                            editFoto === p.url
                                                                ? 'border-[#204a2c] ring-2 ring-[#204a2c]/30'
                                                                : 'border-white group-hover:border-stone-500'
                                                        }`}
                                                    >
                                                        <img src={p.url} alt={p.label} className="w-full h-full object-cover" />
                                                    </div>
                                                    <span className="text-[11px] text-stone-600 group-hover:text-stone-900 truncate w-full text-center">
                                                        {p.label}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Biodata */}
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="profile-nama" className={LABEL_CLASS}>
                                            Nama Lengkap <span className="text-rose-700">*</span>
                                        </label>
                                        <input
                                            id="profile-nama"
                                            type="text"
                                            required
                                            value={editNama}
                                            onChange={(e) => setEditNama(e.target.value)}
                                            placeholder="Nama lengkap Anda"
                                            className={INPUT_CLASS}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                        <div>
                                            <label htmlFor="profile-username" className={LABEL_CLASS}>
                                                Username <span className="text-rose-700">*</span>
                                            </label>
                                            <input
                                                id="profile-username"
                                                type="text"
                                                required
                                                value={editUsername}
                                                onChange={(e) => setEditUsername(e.target.value)}
                                                placeholder="username"
                                                className={`${INPUT_CLASS} font-mono`}
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="profile-email" className={LABEL_CLASS}>
                                                Alamat Email <span className="text-rose-700">*</span>
                                            </label>
                                            <input
                                                id="profile-email"
                                                type="email"
                                                required
                                                value={editEmail}
                                                onChange={(e) => setEditEmail(e.target.value)}
                                                placeholder="nama@email.com"
                                                className={INPUT_CLASS}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="profile-hp" className={LABEL_CLASS}>
                                            Nomor Telepon / WhatsApp
                                        </label>
                                        <input
                                            id="profile-hp"
                                            type="tel"
                                            value={editNoHp}
                                            onChange={(e) => setEditNoHp(e.target.value)}
                                            placeholder="081234567890"
                                            className={`${INPUT_CLASS} font-mono`}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="profile-alamat" className={LABEL_CLASS}>
                                            Alamat Pengiriman Utama
                                        </label>
                                        <textarea
                                            id="profile-alamat"
                                            rows="2"
                                            value={editAlamat}
                                            onChange={(e) => setEditAlamat(e.target.value)}
                                            placeholder="Nama jalan, nomor rumah, kecamatan, kota, kode pos"
                                            className={`${INPUT_CLASS} min-h-[76px] resize-none`}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="profile-password" className={LABEL_CLASS}>
                                            Ganti Password{' '}
                                            <span className="text-stone-600 font-normal text-xs">
                                                (Kosongkan jika tidak diubah)
                                            </span>
                                        </label>
                                        <input
                                            id="profile-password"
                                            type="password"
                                            value={editPassword}
                                            onChange={(e) => setEditPassword(e.target.value)}
                                            placeholder="Minimal 6 karakter"
                                            className={INPUT_CLASS}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full min-h-[46px] py-3 px-5 bg-[#204a2c] hover:bg-[#15351e] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] focus-visible:ring-offset-2"
                                >
                                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    <span>Simpan Perubahan Profil</span>
                                </button>

                                {/* Demo Switcher */}
                                <div className="pt-4 border-t border-stone-200">
                                    <span className="text-xs font-semibold text-stone-600 block mb-2.5">
                                        Ganti Akun Demo Pengujian:
                                    </span>
                                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                                        <button
                                            type="button"
                                            onClick={() => handleSwitch(1)}
                                            disabled={loading}
                                            className={`min-h-[44px] p-2.5 rounded-lg border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] ${
                                                currentUser?.id_user === 1
                                                    ? 'bg-stone-900 text-white border-stone-900'
                                                    : 'bg-[#faf9f6] border-[#78716c] hover:bg-stone-100 text-stone-800'
                                            }`}
                                        >
                                            <div className="font-bold">Budi Pratama</div>
                                            <div className={`text-[11px] ${currentUser?.id_user === 1 ? 'text-stone-300' : 'text-stone-600'}`}>
                                                @peserta_demo
                                            </div>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleSwitch(2)}
                                            disabled={loading}
                                            className={`min-h-[44px] p-2.5 rounded-lg border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] ${
                                                currentUser?.id_user === 2
                                                    ? 'bg-stone-900 text-white border-stone-900'
                                                    : 'bg-[#faf9f6] border-[#78716c] hover:bg-stone-100 text-stone-800'
                                            }`}
                                        >
                                            <div className="font-bold">Siti Rahmawati</div>
                                            <div className={`text-[11px] ${currentUser?.id_user === 2 ? 'text-stone-300' : 'text-stone-600'}`}>
                                                @siti_rahma
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                {onLogout && (
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            await onLogout();
                                            onClose();
                                        }}
                                        className="w-full min-h-[44px] py-2.5 px-4 rounded-lg border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 font-semibold text-sm flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Keluar dari Akun</span>
                                    </button>
                                )}
                            </form>
                        )}

                        {/* MODE 2: Login Form */}
                        {!currentUser && mode === 'login' && (
                            <form onSubmit={handleLoginSubmit} className="space-y-5">
                                <div>
                                    <label htmlFor="login-identifier" className={LABEL_CLASS}>
                                        Username atau Alamat Email
                                    </label>
                                    <input
                                        ref={identifierInputRef}
                                        id="login-identifier"
                                        type="text"
                                        required
                                        autoComplete="username"
                                        placeholder="nama@email.com"
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                        className={INPUT_CLASS}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="login-password" className={LABEL_CLASS}>
                                        Kata Sandi
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="login-password"
                                            type={showLoginPassword ? 'text' : 'password'}
                                            required
                                            autoComplete="current-password"
                                            placeholder="Masukkan kata sandi"
                                            value={loginPassword}
                                            onChange={(e) => setLoginPassword(e.target.value)}
                                            className={`${INPUT_CLASS} pr-12`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowLoginPassword((prev) => !prev)}
                                            aria-label={showLoginPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                            className="absolute right-0.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg text-stone-600 hover:text-stone-900 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                        >
                                            {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full min-h-[46px] py-3 px-5 bg-[#204a2c] hover:bg-[#15351e] text-white font-semibold text-sm rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] focus-visible:ring-offset-2"
                                >
                                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                                    <span>{loading ? 'Memproses...' : 'Masuk ke Akun'}</span>
                                </button>

                                <div className="text-center text-sm text-stone-600">
                                    Belum memiliki akun?{' '}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMode('register');
                                            setStatusMessage(null);
                                        }}
                                        className="inline-flex items-center min-h-[44px] px-1.5 font-semibold text-[#204a2c] hover:text-[#15351e] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] rounded"
                                    >
                                        Daftar sekarang
                                    </button>
                                </div>

                                {/* Demo helper terpisah dari placeholder */}
                                <div className="pt-4 border-t border-stone-200">
                                    <span className="text-xs font-medium text-stone-600 block mb-2.5">
                                        Isi cepat akun demo untuk uji coba:
                                    </span>
                                    <div className="grid grid-cols-2 gap-2.5">
                                        <button
                                            type="button"
                                            onClick={() => handleFillDemoAccount('peserta_demo')}
                                            className="min-h-[44px] px-3 py-2 rounded-lg border border-[#78716c] bg-[#faf9f6] hover:bg-stone-100 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                        >
                                            <span className="block text-xs font-semibold text-stone-900">Budi Pratama</span>
                                            <span className="block text-[11px] font-mono text-stone-600">@peserta_demo</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFillDemoAccount('siti_rahma')}
                                            className="min-h-[44px] px-3 py-2 rounded-lg border border-[#78716c] bg-[#faf9f6] hover:bg-stone-100 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                        >
                                            <span className="block text-xs font-semibold text-stone-900">Siti Rahmawati</span>
                                            <span className="block text-[11px] font-mono text-stone-600">@siti_rahma</span>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}

                        {/* MODE 3: Register Form */}
                        {!currentUser && mode === 'register' && (
                            <form onSubmit={handleRegisterSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    <div>
                                        <label htmlFor="reg-username" className={LABEL_CLASS}>
                                            Username <span className="text-rose-700">*</span>
                                        </label>
                                        <input
                                            id="reg-username"
                                            type="text"
                                            required
                                            autoComplete="username"
                                            placeholder="username_anda"
                                            value={regUsername}
                                            onChange={(e) => setRegUsername(e.target.value)}
                                            className={INPUT_CLASS}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="reg-email" className={LABEL_CLASS}>
                                            Email <span className="text-rose-700">*</span>
                                        </label>
                                        <input
                                            id="reg-email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            placeholder="nama@email.com"
                                            value={regEmail}
                                            onChange={(e) => setRegEmail(e.target.value)}
                                            className={INPUT_CLASS}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    <div>
                                        <label htmlFor="reg-nama" className={LABEL_CLASS}>
                                            Nama Lengkap <span className="text-rose-700">*</span>
                                        </label>
                                        <input
                                            id="reg-nama"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            placeholder="Nama lengkap Anda"
                                            value={regNamaLengkap}
                                            onChange={(e) => setRegNamaLengkap(e.target.value)}
                                            className={INPUT_CLASS}
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="reg-hp" className={LABEL_CLASS}>
                                            Nomor WhatsApp
                                        </label>
                                        <input
                                            id="reg-hp"
                                            type="tel"
                                            autoComplete="tel"
                                            placeholder="081234567890"
                                            value={regNoHp}
                                            onChange={(e) => setRegNoHp(e.target.value)}
                                            className={INPUT_CLASS}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="reg-password" className={LABEL_CLASS}>
                                        Kata Sandi <span className="text-rose-700">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="reg-password"
                                            type={showRegPassword ? 'text' : 'password'}
                                            required
                                            autoComplete="new-password"
                                            placeholder="Minimal 6 karakter"
                                            value={regPassword}
                                            onChange={(e) => setRegPassword(e.target.value)}
                                            className={`${INPUT_CLASS} pr-12`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowRegPassword((prev) => !prev)}
                                            aria-label={showRegPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                            className="absolute right-0.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg text-stone-600 hover:text-stone-900 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c]"
                                        >
                                            {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="reg-alamat" className={LABEL_CLASS}>
                                        Alamat Pengiriman
                                    </label>
                                    <textarea
                                        id="reg-alamat"
                                        rows="2"
                                        autoComplete="street-address"
                                        placeholder="Alamat lengkap tujuan pengiriman"
                                        value={regAlamat}
                                        onChange={(e) => setRegAlamat(e.target.value)}
                                        className={`${INPUT_CLASS} min-h-[76px] resize-none`}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full min-h-[46px] py-3 px-5 bg-[#204a2c] hover:bg-[#15351e] text-white font-semibold text-sm rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] focus-visible:ring-offset-2"
                                >
                                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                                    <span>{loading ? 'Mendaftarkan...' : 'Daftarkan Akun Baru'}</span>
                                </button>

                                <div className="text-center text-sm text-stone-600">
                                    Sudah memiliki akun?{' '}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMode('login');
                                            setStatusMessage(null);
                                        }}
                                        className="inline-flex items-center min-h-[44px] px-1.5 font-semibold text-[#204a2c] hover:text-[#15351e] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204a2c] rounded"
                                    >
                                        Masuk di sini
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
