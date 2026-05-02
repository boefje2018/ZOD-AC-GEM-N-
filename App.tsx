import Layout from './components/Layout';
import React, { useMemo, useState } from 'react';

type Goal = 'Kas Yapma' | 'Kilo Verme' | 'Güçlenme' | 'Dayanıklılık';
type Equipment = 'Vücut Ağırlığı' | 'Dumbbell' | 'Barbell' | 'Kettlebell' | 'Makine';

const muscleGroups = [
  'Boyun', 'Trapez', 'Omuz', 'Göğüs', 'Sırt/Kanat', 'Erector Spinae', 'Biceps', 'Triceps', 'Ön Kol',
  'Karın/Core', 'Bacak', 'Kalf', 'Kalça',
];

const calculators = [
  'Vücut Kitle İndeksi (BMI)',
  'Vücut Yağ Oranı İndeksi',
  'Yakılan Kalori Hesaplayıcı',
  'Günlük Kalori İhtiyacı Hesaplayıcı',
  'Tek Tekrar Maksimum (One Rep Max)',
  'Kavrama Gücü (Grip Strength) Hesaplayıcı',
];

const starterPrograms = [
  { name: '6 Aylık Vücut Geliştirme', level: 'Orta', cat: 'Bodybuilding' },
  { name: '3x5 Tüm Vücut Güç Antrenmanı', level: 'Başlangıç', cat: 'Fitness' },
  { name: 'Kadınlar İçin Vücut Sıkılaştırma', level: 'Başlangıç', cat: 'Fitness' },
  { name: 'Barbell (Halter) Antrenmanı', level: 'Orta', cat: 'Bodybuilding' },
  { name: '300 Antrenmanı', level: 'İleri', cat: 'Kardiyo' },
  { name: '5 Dakikalık Karın Antrenmanı', level: 'Başlangıç', cat: 'Pilates' },
];

const App: React.FC = () => {
  const [goal, setGoal] = useState<Goal>('Kas Yapma');
  const [equipment, setEquipment] = useState<Equipment>('Vücut Ağırlığı');
  const [search, setSearch] = useState('');

  const filteredMuscles = useMemo(
    () => muscleGroups.filter((m) => m.toLowerCase().includes(search.toLowerCase())),
    [search],
  );

  return (
    <Layout>
      <div className="space-y-6 md:space-y-10">
      <section className="rounded-3xl bg-gradient-to-br from-emerald-500/20 via-slate-900 to-slate-900 border border-white/10 p-5 md:p-8">
        <p className="text-xs tracking-[0.25em] text-emerald-300 mb-2">FITNESS PLANLAYICI</p>
        <h2 className="text-3xl md:text-5xl font-black leading-tight">Hedefine Uygun Planı Tasarla, Uygula ve Paylaş</h2>
        <p className="text-slate-300 mt-3 max-w-2xl">Modern, mobil öncelikli arayüzle antrenman planlayıcı, egzersiz kütüphanesi, hesaplayıcılar ve hazır programlar tek bir deneyimde.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold">Hızlı Başla</button>
          <button className="px-4 py-2 rounded-xl bg-white/10 border border-white/10">Programları Gör</button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <h3 className="font-bold text-xl mb-3">1) Temel Yapı ve Navigasyon</h3>
          <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
            <li>Ana sayfa: Öne çıkan planlar + hızlı erişim butonları</li>
            <li>Kullanıcı profili: Giriş, kayıt, profil yönetimi</li>
            <li>Arama: Egzersiz ve planlarda anlık filtreleme</li>
          </ul>
        </article>
        <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <h3 className="font-bold text-xl mb-3">2) Workout Builder</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <label className="flex flex-col gap-1">Hedef
              <select value={goal} onChange={(e) => setGoal(e.target.value as Goal)} className="bg-slate-800 border border-white/10 rounded-lg p-2">
                {(['Kas Yapma', 'Kilo Verme', 'Güçlenme', 'Dayanıklılık'] as Goal[]).map((g) => <option key={g}>{g}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1">Ekipman
              <select value={equipment} onChange={(e) => setEquipment(e.target.value as Equipment)} className="bg-slate-800 border border-white/10 rounded-lg p-2">
                {(['Vücut Ağırlığı', 'Dumbbell', 'Barbell', 'Kettlebell', 'Makine'] as Equipment[]).map((eq) => <option key={eq}>{eq}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-100">
            Plan özeti: <b>{goal}</b> odaklı, <b>{equipment}</b> uyumlu antrenman şablonu hazır. Set/rep/tempo/dinlenme alanlarıyla detaylandırılabilir.
          </div>
          <div className="mt-3 flex gap-2 text-sm">
            <button className="px-3 py-2 bg-white/10 rounded-lg">Planı Paylaş</button>
            <button className="px-3 py-2 bg-white/10 rounded-lg">Eğitmen Modu</button>
          </div>
        </article>
      </section>

      <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
        <h3 className="font-bold text-xl mb-3">3) Egzersiz Kütüphanesi</h3>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Kas grubu veya egzersiz ara..."
          className="w-full md:w-96 bg-slate-800 border border-white/10 rounded-lg p-2 mb-4"
        />
        <div className="flex flex-wrap gap-2">
          {filteredMuscles.map((m) => <span key={m} className="px-3 py-1 rounded-full bg-white/10 text-sm">{m}</span>)}
        </div>
        <p className="text-sm text-slate-300 mt-4">Her egzersiz için doğru form, teknik ipuçları, telif uyumlu özgün görsel/video alanı ve kardiyo + tüm vücut kategorileri bulunur.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <h3 className="font-bold text-xl mb-3">4) Fitness Hesaplayıcıları</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            {calculators.map((c) => <li key={c} className="bg-white/5 rounded-lg p-2">{c}</li>)}
          </ul>
        </article>
        <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <h3 className="font-bold text-xl mb-3">5) Hazır Programlar</h3>
          <div className="space-y-2 text-sm">
            {starterPrograms.map((p) => (
              <div key={p.name} className="p-3 rounded-lg bg-white/5 border border-white/5">
                <p className="font-semibold">{p.name}</p>
                <p className="text-slate-300">{p.cat} • {p.level}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <h3 className="font-bold text-xl mb-3">6) İçerik & Blog</h3>
          <ul className="space-y-3 text-sm">
            <li className="p-3 bg-white/5 rounded-lg">☀️ Güneş Işığının Metabolizmaya Etkisi</li>
            <li className="p-3 bg-white/5 rounded-lg">🏃 Maraton Farkındalıkları: Tempo, Beslenme, Toparlanma</li>
            <li className="p-3 bg-white/5 rounded-lg">🥗 Egzersiz Öncesi ve Sonrası Beslenme Tüyoları</li>
          </ul>
        </article>
        <article className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <h3 className="font-bold text-xl mb-3">7) Teknik & Yasal</h3>
          <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
            <li>Hakkımızda</li>
            <li>İletişim (e-posta + harita entegrasyonu)</li>
            <li>Gizlilik Politikası</li>
            <li>Kullanım Şartları</li>
          </ul>
          <p className="mt-3 text-xs text-slate-400">Not: Bu demo arayüzde kullanılan içerik/medya alanları özgün ve telif uyumlu materyaller için ayrılmıştır.</p>
        </article>
      </section>
      </div>
    </Layout>
  );
};

export default App;
