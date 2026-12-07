/**
 * Goods Archive のシステム構成図(SVG)
 * 図を変えるときはこのファイルの座標と文字を編集する。
 */
const box = "fill-white stroke-[#1e4e8c]";
const text = "fill-[#111827] text-[13px]";
const sub = "fill-[#6b7280] text-[11px]";

export function ArchitectureDiagram() {
  return (
    <figure>
      <div className="overflow-x-auto rounded-lg border border-line bg-white p-4">
        <svg viewBox="0 0 760 380" role="img" aria-labelledby="arch-title" className="mx-auto h-auto w-full min-w-[640px]">
          <title id="arch-title">
            利用者のブラウザから Next.js アプリケーションを経由し、Supabase・Stripe・Resend とつながる構成図
          </title>
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" className="fill-[#6b7280]" />
            </marker>
          </defs>

          {/* 利用者 */}
          <text x="20" y="28" className={sub}>利用者</text>
          <rect x="20" y="40" width="170" height="56" rx="8" className={box} />
          <text x="35" y="64" className={text}>公開サイト</text>
          <text x="35" y="82" className={sub}>来訪者・購入者・譲渡者</text>
          <rect x="20" y="112" width="170" height="56" rx="8" className={box} />
          <text x="35" y="136" className={text}>管理画面</text>
          <text x="35" y="154" className={sub}>スタッフ(PC)</text>
          <rect x="20" y="184" width="170" height="56" rx="8" className={box} />
          <text x="35" y="208" className={text}>業務画面</text>
          <text x="35" y="226" className={sub}>スマホでラベル読み取り</text>

          {/* アプリケーション */}
          <text x="270" y="28" className={sub}>アプリケーション(Vercel)</text>
          <rect x="270" y="40" width="220" height="200" rx="10" className="fill-[#eaf1fa] stroke-[#1e4e8c]" />
          <text x="290" y="70" className={`${text} font-bold`}>Next.js(App Router)</text>
          <text x="290" y="98" className={sub}>・画面(サーバーコンポーネント)</text>
          <text x="290" y="120" className={sub}>・入力値の検査</text>
          <text x="290" y="142" className={sub}>・Stripe Webhook の受信</text>
          <text x="290" y="164" className={sub}>・メール送信(環境ごとに宛先制御)</text>
          <text x="290" y="186" className={sub}>・環境の切替(開発/テスト/本番)</text>

          {/* 外部サービス */}
          <text x="570" y="28" className={sub}>データ・外部サービス</text>
          <rect x="570" y="40" width="170" height="80" rx="8" className={box} />
          <text x="585" y="64" className={text}>Supabase</text>
          <text x="585" y="82" className={sub}>PostgreSQL・認証</text>
          <text x="585" y="100" className={sub}>在庫処理はDB関数</text>
          <rect x="570" y="136" width="170" height="44" rx="8" className={box} />
          <text x="585" y="163" className={text}>Stripe(決済)</text>
          <rect x="570" y="196" width="170" height="44" rx="8" className={box} />
          <text x="585" y="223" className={text}>Resend(メール)</text>

          {/* 矢印 */}
          <line x1="190" y1="68" x2="268" y2="100" stroke="#6b7280" markerEnd="url(#arrow)" />
          <line x1="190" y1="140" x2="268" y2="140" stroke="#6b7280" markerEnd="url(#arrow)" />
          <line x1="190" y1="212" x2="268" y2="180" stroke="#6b7280" markerEnd="url(#arrow)" />
          <line x1="490" y1="80" x2="568" y2="80" stroke="#6b7280" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
          <line x1="490" y1="158" x2="568" y2="158" stroke="#6b7280" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
          <line x1="490" y1="218" x2="568" y2="218" stroke="#6b7280" markerEnd="url(#arrow)" />

          {/* CI */}
          <rect x="270" y="290" width="470" height="60" rx="8" className="fill-white stroke-[#d1d5db]" strokeDasharray="5 4" />
          <text x="290" y="316" className={text}>GitHub Actions(CI)</text>
          <text x="290" y="336" className={sub}>push・プルリクエストごとに lint → 型チェック → テスト → DB検証 → ビルド</text>
          <text x="20" y="316" className={sub}>開発環境では Supabase の代わりに</text>
          <text x="20" y="334" className={sub}>組み込みDB(PGlite)で起動できる</text>
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-ink-sub">
        システム構成図<span className="md:hidden">(横にスクロールできます)</span>
      </figcaption>
    </figure>
  );
}
