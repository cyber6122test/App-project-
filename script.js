// TEMPEL CONFIG DARI FIREBASE CONSOLE DI SINI
const firebaseConfig = {
  apiKey: "AIzaSyBGrRf2aZ5AVATzHN4iIeCV77gxKuIl_H8",
  authDomain: "kyy-uyy.firebaseapp.com",
  projectId: "kyy-uyy",
  storageBucket: "kyy-uyy.firebasestorage.app",
  messagingSenderId: "767873426443",
  appId: "1:767873426443:web:f346c8a507f102ff51d30e",
  measurementId: "G-BT1D379WEV"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const statusRef = firebase.firestore().doc("site/status");
const signInWithEmailAndPassword = (a, e, p) => a.signInWithEmailAndPassword(e, p);
const signOut = a => a.signOut();
const onAuthStateChanged = (a, f) => a.onAuthStateChanged(f);
const setDoc = (r, d) => r.set(d);
const onSnapshot = (r, ok, err) => r.onSnapshot(ok, err);

// UBAH DATA DI SINI
const APPS = [
  { nama: "Aplikasi saya", info: "Link demo", url: "https://example.com" },
  { nama: "Website saya", info: "Link demo", url: "https://example.org" }
];

const el = id => document.getElementById(id);
const ambil = k => { try { return localStorage.getItem(k) } catch (e) { return null } };
const simpan = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };
let off = true, timer;

function toast(t) {
  el("toast").textContent = t;
  el("toast").hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => el("toast").hidden = true, 6000);
}

function tampil() {
  el("status").textContent = off ? "● Offline" : "● Online";
  el("status").classList.toggle("off", off);
  el("ganti").textContent = off ? "Jadikan online" : "Jadikan offline";
  el("daftar").innerHTML = "";
  APPS.filter(a => a.nama.toLowerCase().includes(el("cari").value.toLowerCase())).forEach(a => {
    const x = document.createElement("a");
    x.className = "link" + (off ? " mati" : "");
    x.href = off ? "#" : a.url;
    x.innerHTML = `<span>${a.nama}<small>${a.info}</small></span><span>›</span>`;
    if (off) x.onclick = e => { e.preventDefault(); toast("Maaf, server sedang offline"); };
    el("daftar").append(x);
  });
}

function admin(masuk) {
  el("login").hidden = masuk;
  el("ganti").hidden = el("keluar").hidden = !masuk;
  el("pw").value = "";
}
el("masuk").onclick = () => {
  const u = el("usn").value.trim().toLowerCase();
  const email = u.includes("@") ? u : u + "@kyy.app";
  signInWithEmailAndPassword(auth, email, el("pw").value)
    .then(() => toast("Login berhasil"))
    .catch(err => toast("Login gagal: " + (err.code || err.message)));
};
el("keluar").onclick = () => signOut(auth);
el("ganti").onclick = () =>
  setDoc(statusRef, { online: off }).catch(() => toast("Gagal mengubah status"));
onAuthStateChanged(auth, user => admin(!!user));
onSnapshot(statusRef,
  snap => { off = snap.data()?.online === false; tampil(); },
  () => toast("Database tidak bisa dibaca"));
el("cari").oninput = tampil;
el("tema").onclick = () => simpan("tema", document.body.classList.toggle("gelap") ? "gelap" : "terang");
el("bagikan").onclick = () => navigator.share
  ? navigator.share({ title: "Profil kyy", url: location.href }).catch(() => {})
  : toast("Salin alamat halaman dari browser untuk membagikan");

function waktu() {
  const d = new Date(), h = d.getHours();
  el("salam").textContent = "Selamat " + (h < 11 ? "pagi" : h < 15 ? "siang" : h < 18 ? "sore" : "malam");
  el("jam").textContent = d.toLocaleString("id-ID", { dateStyle: "full", timeStyle: "short" });
}
if (ambil("tema") === "gelap") document.body.classList.add("gelap");
el("jumlah").textContent = APPS.length;
waktu(); setInterval(waktu, 30000); tampil();
