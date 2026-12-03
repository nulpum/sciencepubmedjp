// career / 転職系 ASP の CTA カタログ。
//
// 運用方針:
//   - url が PLACEHOLDER の 間 は 見た目 だけ レンダリング、 href は `#` で click ゼロ
//   - 実 URL が 入った 段階 で placeholder = false に して 本番 配信
//   - 読者層 memory (大学生+研究者、看護・薬学系学生) に 合わせた variant 設計
//
// ASP 候補 (単価 高 順):
//   - 医師転職ドットコム / リクルートドクターズキャリア: 医師 転職 (¥50,000-100,000/件)
//   - JAC Recruitment: 研究職 ハイクラス (¥30,000-50,000/件)
//   - マイナビ看護師 / ナース人材バンク: 看護師 転職 (¥10,000-30,000/件)
//   - リクナビ 薬剤師 / ファル・メイト: 薬剤師 (¥10,000-20,000/件)
//   - リクルートエージェント: ジェネラル 大学生 (¥3,000-10,000/件)

export type CareerVariant = 'nurse' | 'doctor' | 'pharmacist' | 'researcher' | 'general' | 'english_learning';

export interface CareerCTA {
  id: string;
  variant: CareerVariant;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  url: string;
  provider: string;
  disclosureShort: string;
  placeholder: boolean;
  /** A8 など の 1x1 impression tracking pixel URL (任意) */
  impressionPixel?: string;
  alternatives?: Array<{
    url: string;
    provider: string;
    title?: string;
    description?: string;
    bullets?: string[];
    ctaLabel?: string;
    impressionPixel?: string;
  }>;
}

export const CAREER_CTAS: Record<CareerVariant, CareerCTA> = {
  nurse: {
    id: 'nurse-v1',
    variant: 'nurse',
    title: '🏥 看護師の求人・転職をサポート',
    description:
      '看護系の論文解説を読んでいるあなたへ。MCナースネットなら登録無料で、常勤・派遣・単発バイトまで幅広い看護師求人をプロが紹介。在学中の情報収集にも。',
    bullets: [
      '登録・利用すべて無料',
      '常勤 / 派遣 / 単発バイトを一括検索',
      '在学中の情報収集 OK',
    ],
    ctaLabel: '無料で看護師求人を見てみる →',
    url: 'https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3789847&pid=892757780',
    provider: 'MCナースネット (バリューコマース経由)',
    disclosureShort: '#PR / アフィリエイトリンク',
    placeholder: false,
    alternatives: [
      {
        url: 'https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3789847&pid=892757782',
        provider: 'スーパーナース長期派遣 (バリューコマース経由)',
        title: '🏥 看護師の長期派遣・転職をサポート',
        description:
          '在学中の実習や卒後のキャリア形成を見据えて。スーパーナースの長期派遣なら、希望条件で働きたい病院を選びながら実務経験を積める。',
        ctaLabel: '無料で派遣求人を見てみる →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5804434&p_id=7541&pc_id=21774&pl_id=94512',
        provider: 'type女性の転職エージェント (もしも経由)',
        title: '🌸 女性の転職をサポート (看護学生/若手看護師)',
        description:
          '女性キャリアに特化したtype女性の転職エージェント。看護・医療系からの転職や、両立しやすい職場を探している方の面談を無料サポート。',
        bullets: [
          '登録無料・完全無料利用',
          '女性キャリア支援に特化',
          '面談後の押し売りなし',
        ],
        ctaLabel: '無料で女性向け求人を見てみる →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5910224&p_id=1438&pc_id=2516&pl_id=21535',
        provider: 'アステッキ医療系資格試験教材 (もしも経由)',
        title: '📚 看護師国家試験・医療系資格の対策教材',
        description:
          '看護師国家試験・看護学生向け eラーニング講座と問題集。在学中の基礎固めから直前対策まで、合格者の学習ノウハウを体系化した教材。',
        bullets: [
          '看護師国家試験対策コース充実',
          'eラーニングでスキマ学習',
          '問題集は紙 / PDF 両対応',
        ],
        ctaLabel: '国試対策教材を見てみる →',
      },
    ],
  },
  doctor: {
    id: 'doctor-v1',
    variant: 'doctor',
    title: '🩺 医師専門のキャリア相談・転職支援',
    description:
      '若手医師・レジデント・医学部高学年のあなたへ。医師転職ドットコムは医師専門のキャリア相談サービス。病院別の生の年収データ、当直回数、非公開求人まで。',
    bullets: [
      '完全無料・秘密厳守',
      '専門医取得後のキャリアパス相談',
      '留学・研究職・産業医への切替相談',
    ],
    ctaLabel: '医師専門キャリア相談を無料で始める →',
    url: 'https://px.a8.net/svt/ejp?a8mat=4BGTLR+BW2OQA+24CC+644DU',
    provider: '医師転職ドットコム (A8 経由)',
    disclosureShort: '#PR / アフィリエイトリンク',
    placeholder: false,
    impressionPixel: 'https://www19.a8.net/0.gif?a8mat=4BGTLR+BW2OQA+24CC+644DU',
  },
  pharmacist: {
    id: 'pharmacist-v1',
    variant: 'pharmacist',
    title: '💊 薬剤師の転職・調剤/病院/製薬',
    description:
      '薬学系の論文を読んでいるあなたへ。調剤・病院・ドラッグストア・製薬企業まで、薬剤師専門の求人サービス。',
    bullets: [
      '登録無料・在職中の相談 OK',
      '製薬企業 MR / DI 職の求人多数',
      '転職後の年収アップ実績平均 +60万円',
    ],
    ctaLabel: '薬剤師求人を無料で見る →',
    url: '#placeholder-asp-url',
    provider: 'リクナビ薬剤師等 (審査中)',
    disclosureShort: '#PR / アフィリエイトリンク',
    placeholder: true,
  },
  researcher: {
    id: 'researcher-v1',
    variant: 'researcher',
    title: '🔬 研究・若手ハイキャリア向けスカウト転職',
    description:
      'バイオ・医療・研究・技術分野の20-30代向けスカウト型転職サービス。匿名プロフィール登録だけで企業からスカウトが届く。',
    bullets: [
      '登録・利用すべて無料',
      '匿名プロフィールで現職にバレない',
      '研究から事業側へのキャリアチェンジ相談可',
    ],
    ctaLabel: '無料でスカウトを受けてみる →',
    url: 'https://af.moshimo.com/af/c/click?a_id=5909684&p_id=7790&pc_id=22577&pl_id=96954',
    provider: 'REFLAME (もしもアフィリエイト経由)',
    disclosureShort: '#PR / アフィリエイトリンク',
    placeholder: false,
    alternatives: [
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5804478&p_id=7079&pc_id=20253&pl_id=89363',
        provider: 'MBAロンダリング (もしも経由)',
        title: '🎓 国内MBA・MOT の合格支援 (大学院卒向け)',
        description:
          '研究職・ポスドク・大学院卒のあなたへ。アカデミアからビジネスへのキャリア転換を国内MBA・MOT で実現するための合格支援サービス。',
        bullets: [
          '無料相談 OK',
          '主要国内MBA の合格実績多数',
          '仕事との両立に配慮したスケジュール',
        ],
        ctaLabel: '無料でMBA相談を予約する →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5800877&p_id=3953&pc_id=9863&pl_id=54677',
        provider: 'スタアカスタビジアカデミー (もしも経由)',
        title: '🤖 データサイエンス・AI を体系学習 (研究者向け)',
        description:
          'バイオインフォ・ゲノミクス・統計解析に興味のある研究職・大学院生のあなたへ。スタアカの有料プランなら、統計・機械学習・Python を体系的に学べる。',
        bullets: [
          '動画 + 演習で実装力を身につける',
          'Kaggle / 論文への応用事例多数',
          '研究 → データサイエンティスト転身の定番',
        ],
        ctaLabel: '有料プランを詳しく見る →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5909951&p_id=5152&pc_id=13967&pl_id=67654',
        provider: '学会ポスタードットコム (もしも経由)',
        title: '📊 学会ポスターのオンライン印刷・発注',
        description:
          '学会発表を控える研究者・大学院生のあなたへ。学会ポスタードットコムなら、データ入稿から当日配送までワンストップ。修正校正サービスもあり。',
        bullets: [
          '最短翌日配送 OK',
          '学会ポスターの定型サイズ対応',
          'PDF / PowerPoint から直接入稿',
        ],
        ctaLabel: '学会ポスターの料金を見る →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5800904&p_id=2402&pc_id=5229&pl_id=31556',
        provider: 'ProgrammingHacks (もしも経由)',
        title: '💻 プログラミング独学 (研究室 → IT 転身候補)',
        description:
          '研究室の解析作業を自動化したい、またはアカデミアから IT 系に転身を考えている方向けのオンラインプログラミングスクール。',
        bullets: [
          '動画講座で自分のペースで学習',
          'Python / Web / 自動化等幅広いコース',
          '一括買取型で月額不要',
        ],
        ctaLabel: '講座の詳細を見る →',
      },
    ],
  },
  general: {
    id: 'general-v1',
    variant: 'general',
    title: '🎓 20代・若手向け転職エージェント',
    description:
      '20代・第二新卒中心の転職エージェント。大学院卒業後の就職、研究室からの離脱、専攻外へのキャリアチェンジを考えている方向け。',
    bullets: [
      '登録無料・在職中 OK',
      '20代の転職支援実績豊富',
      '希望業界の内情をプロに相談',
    ],
    ctaLabel: '無料で転職相談を始める →',
    url: 'https://af.moshimo.com/af/c/click?a_id=5804433&p_id=7540&pc_id=21772&pl_id=94510',
    provider: 'type転職エージェント (もしもアフィリエイト経由)',
    disclosureShort: '#PR / アフィリエイトリンク',
    placeholder: false,
    alternatives: [
      {
        url: 'https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3789847&pid=892757784',
        provider: 'ユメキャリ就職エージェント (バリューコマース経由)',
        title: '🎓 28卒新卒・院卒向け就活エージェント',
        description:
          '28卒 (大学4年・修士2年) のあなたへ。年内内定を目指す新卒特化の無料エージェント。研究室と就活の両立をプロがサポート。',
        bullets: [
          '登録無料・完全無料利用',
          '28卒向けの選考ルート多数',
          'ES・面接対策を個別サポート',
        ],
        ctaLabel: '28卒向け内定相談を始める →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5804453&p_id=7309&pc_id=21003&pl_id=92066',
        provider: 'ビーシャイン 20代就職転職 (もしも経由)',
        title: '✨ 20代特化の就職・転職支援サービス',
        description:
          '20代前半の新卒 / 第二新卒 / 既卒のあなたへ。ビーシャインなら面談だけで ¥20,000 相当のキャリア相談が無料。学歴・職歴に自信がなくても大丈夫。',
        bullets: [
          '20代の支援実績多数',
          '面談だけで OK、押し売りなし',
          '完全無料利用',
        ],
        ctaLabel: '20代向け無料相談を予約 →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5800934&p_id=5676&pc_id=15670&pl_id=76515',
        provider: 'ミラキャリ 20代事務職転職 (もしも経由)',
        title: '💼 20代未経験からの事務職転職',
        description:
          '研究室を離れて事務系の安定職へ転職したい 20代のあなたへ。ミラキャリは未経験 OK の事務職求人に特化。',
        bullets: [
          '未経験 OK の事務求人多数',
          '書類選考の通過率高め',
          '12月中旬まで報酬アップキャンペーン',
        ],
        ctaLabel: '事務職の求人を見てみる →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5909793&p_id=6615&pc_id=18829&pl_id=84438',
        provider: 'OwenCareer 応援キャリア (もしも経由)',
        title: '🤝 20代向け応援型キャリア相談',
        description:
          '何から始めればいいか分からない 20代のあなたへ。 OwenCareer の応援型コーチングで自分に合うキャリアを一緒に見つける。',
        bullets: [
          '無料相談 OK',
          'コーチング型でじっくり伴走',
          'LINE でも相談可能',
        ],
        ctaLabel: '無料相談を始める →',
      },
    ],
  },
  english_learning: {
    id: 'english-learning-v1',
    variant: 'english_learning',
    title: '📘 英語論文を読む力を鍛える',
    description:
      'PubMed論文の英語がスラスラ読めるようになりたい方へ。スタディサプリENGLISHビジネス英語コースなら、科学論文・ビジネスメール両対応の実践英語を短期間で習得。',
    bullets: [
      '7日間無料体験 (期間内キャンセル無料)',
      'スマホ1日5分から継続可',
      'TOEIC スコア平均 +100点の実績',
    ],
    ctaLabel: '7日間無料で試してみる →',
    url: 'https://px.a8.net/svt/ejp?a8mat=4BGTLQ+16V8C2+3AQG+TRVYQ',
    provider: 'スタディサプリENGLISH ビジネス英語 (A8.net 経由)',
    disclosureShort: '#PR / アフィリエイトリンク',
    placeholder: false,
    alternatives: [
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5800909&p_id=5144&pc_id=13942&pl_id=67594',
        provider: 'egnite ビジネス英語コーチング (もしも経由)',
        title: '📘 ビジネス英語のマンツーマンコーチング',
        description:
          'PubMed 論文を読める、書ける、話せるへ。 egnite のビジネス英語コーチングなら、短期で実務で使える英語力を身につけられる。',
        bullets: [
          'マンツーマン伴走型',
          '論文 / プレゼン / メール対応',
          '成果コミット型のプログラム',
        ],
        ctaLabel: '有料プログラムを詳しく見る →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5909867&p_id=6176&pc_id=17367&pl_id=79710',
        provider: 'テック英語 TOEIC専門コーチング (もしも経由)',
        title: '📈 TOEIC スコアを伸ばす専門コーチング',
        description:
          '大学院試験 / 就活 / 留学で TOEIC スコアが必要な方へ。無料体験コーチングで自分の弱点を可視化。',
        bullets: [
          '無料体験コーチング実施中',
          'スコア UP の目標設計を支援',
          '短期集中プログラム',
        ],
        ctaLabel: '無料体験コーチングを予約 →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5910161&p_id=2928&pc_id=6732&pl_id=96401',
        provider: 'HLCA 医療英語オンラインスクール (もしも経由)',
        title: '🩺 医療現場で使える英語を学ぶ (HLCA)',
        description:
          '医療職・医学生・看護学生のための医療英語専門オンラインスクール。患者説明・論文読解・海外学会まで幅広くカバー。',
        bullets: [
          '医療現場直結のカリキュラム',
          '無料カウンセリングあり',
          '現役医療通訳者が講師',
        ],
        ctaLabel: '無料カウンセリングを予約 →',
      },
      {
        url: 'https://af.moshimo.com/af/c/click?a_id=5909914&p_id=5804&pc_id=16069&pl_id=74490',
        provider: 'SpeakNow 英語コーチング (もしも経由)',
        title: '🗣️ スピーキング特化の英語コーチング',
        description:
          '論文は読めるけど話せない、国際学会の発表や質疑に不安がある方向けのスピーキング特化コーチング。',
        bullets: [
          '無料カウンセリングあり',
          'スピーキングに特化',
          '科学分野の専門英語にも対応',
        ],
        ctaLabel: '無料カウンセリングを予約 →',
      },
    ],
  },
};

export function hashSlug(s?: string): number {
  if (!s) return 0;
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * 記事 slug / カテゴリ / タグ から variant を 選ぶ。 slug hash で 決定論的 ローテ。
 * - 特定 マッチ (doctor/nurse/pharmacist) が live な ら 最優先
 * - それ 以外 は 全 live variant を weighted pool で 分散 配信 (節操 なく)
 * - 研究系 / biology は researcher 寄り、 psychology / その他 は general 寄り
 * - placeholder 状態 の variant は 絶対 選ばない (本番 非表示 回避)
 */
export function pickCareerVariant(opts: {
  category?: string;
  tags?: string[];
  slug?: string;
  lang?: 'ja' | 'en';
}): CareerVariant | null {
  if (opts.lang === 'en') return null;

  const haystack = [
    opts.slug || '',
    ...(opts.tags || []),
  ].join(' ').toLowerCase();
  const isLive = (v: CareerVariant) => !CAREER_CTAS[v].placeholder;
  const slugHash = hashSlug(opts.slug);

  // 1. 特定 マッチ (live な ら 最優先)
  if (/(doctor|physician|医師|clinical)/i.test(haystack) && isLive('doctor')) return 'doctor';
  if (/(nurse|nursing|看護)/i.test(haystack) && isLive('nurse')) return 'nurse';
  if (/(pharmac|薬剤|drug|medication)/i.test(haystack) && isLive('pharmacist')) return 'pharmacist';

  // 2. 全 live variant を weighted pool で ローテ 分散
  const isResearch = /(research|phd|postdoc|biology|biotechn|genomics|研究)/i.test(haystack) || opts.category === 'biology';
  const isPsych = /(psycholog|心理|mental|depression|anxiety|cognit)/i.test(haystack) || opts.category === 'psychology';

  const ALL: CareerVariant[] = ['researcher', 'general', 'nurse', 'doctor', 'pharmacist', 'english_learning'];
  const pool: CareerVariant[] = [];
  for (const v of ALL) {
    if (!isLive(v)) continue;
    // 文脈 に 応じて 重み 調整
    let weight = 1;
    if (v === 'researcher' && isResearch) weight = 3;
    else if (v === 'general' && isPsych) weight = 3;
    else if (v === 'english_learning') weight = 2; // 英語 は どの 読者 にも 刺さる
    for (let i = 0; i < weight; i++) pool.push(v);
  }
  if (pool.length === 0) return null;
  return pool[slugHash % pool.length];
}
