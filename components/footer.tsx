export function Footer() {
  return (
    <footer className="mt-20 border-t border-neutral-200 bg-[#fbfbfb]">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 md:grid-cols-4 md:px-8">
        <div>
          <h4 className="text-xs font-bold tracking-[0.6px] uppercase">Kurumsal</h4>
          <ul className="mt-4 space-y-1 text-sm text-[#555]">
            <li>Hakkimizda</li>
            <li>Yeni Gelenler</li>
            <li>Iletisim</li>
            <li>Magaza</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold tracking-[0.6px] uppercase">Yardim</h4>
          <ul className="mt-4 space-y-1 text-sm text-[#555]">
            <li>Siparis Takibi</li>
            <li>Siparis Durumu</li>
            <li>Teslimat</li>
            <li>Kargo Bilgileri</li>
            <li>Sik Sorulanlar</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold tracking-[0.6px] uppercase">Faydali Linkler</h4>
          <ul className="mt-4 space-y-1 text-sm text-[#555]">
            <li>Ozel Firsatlar</li>
            <li>Hediye Ceki</li>
            <li>Kampanyalar</li>
            <li>Kullanim Kosullari</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold tracking-[0.6px] uppercase">Bultene Katil</h4>
          <div className="mt-4 flex items-center border-b border-neutral-300 pb-2">
            <input
              type="email"
              placeholder="E-posta adresiniz"
              className="w-full bg-transparent text-sm text-[#555] outline-none placeholder:text-[#777]"
            />
            <button type="button" aria-label="Submit email" className="text-[#555]">
              ›
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 border-t border-neutral-200 px-4 py-6 text-xs text-[#555] md:flex-row md:items-center md:justify-between md:px-8">
        <p>© 2026 Burcu Kutsal BK-Butik</p>
        <p>Gizlilik Politikasi · Kullanim Kosullari</p>
      </div>
    </footer>
  );
}
