// Public research outline. Status describes work in progress, not validated results.
export const updatedAt = "2026-12-30";

export const phases = [
  { num: "01", title: "生育観測・記録の基盤", en: "Observation Baseline", status: "準備・整備中", desc: "最初の検証対象を小豆の出芽・開花・成熟とし、観測項目、画像取得条件、人による記録との比較方法を定める。公開データ解析とローカルAIの実行環境を整備する。" },
  { num: "02", title: "圃場での稠密な観測", en: "Dense Field Observation", status: "研究構想", desc: "センサーと移動基盤を組み合わせ、同じ区画を継続的に観測する。欠測、認識精度、記録に必要な工数を評価する。" },
  { num: "03", title: "育種選抜への有効性評価", en: "Breeding Evaluation", status: "研究構想", desc: "観測頻度と記録精度が、生育評価や育種選抜にどのように寄与するかを、人による観測を基準に検証する。" },
  { num: "04", title: "農業Physical AIへの統合", en: "Autonomous Field Intelligence", status: "長期構想", desc: "観測・認識・記録を基盤として、移動・判断・作業を統合する。除草などの圃場管理への展開は、安全性と実証結果を踏まえて検討する。" },
];

export const publishedWork = [
  "変異検出とGSパネル作成のパイプライン（crop-variant-pipeline）：小豆の公開WGSデータ20検体で、通しの実行を確認",
  "公開GWAS要約統計量の点検と整理（crop-gwas-evidence）：小豆の公開データで検証",
  "ゲノム予測モデルの比較（crop-genomic-selection）：大豆の公開データ（SoyNAM）で再現性を検証",
];

export const currentStatus = [
  "小豆の生育段階を自動観測・記録する研究計画の具体化",
  "育種ゲノムデータを解析の前に点検する診断の準備",
  "ローカルAI・エッジAIの実行環境と検証手順の整備",
  "センサー構成・移動基盤・観測精度の評価方法の検討",
];

export const researchProjects = [
  { name: "小豆の生育観測", status: "準備・整備中", desc: "小豆の出芽期・開花始まり・開花期・成熟期・完熟期を、画像やセンサーでどこまで捉えられるかを、人による観測を基準に検証する。" },
  { name: "夜間の形質評価", status: "研究構想", desc: "夜間の圃場で、画像やセンサーを使って作物の形質を評価できるかを検証する。" },
  { name: "遺伝子型と環境の相互作用の解明", status: "研究構想", desc: "品種や系統の収量や生育が、栽培環境によってどう変わるかを解析し、育種選抜に活かす。" },
  { name: "育種ゲノムデータの点検と解析", status: "一部公開済み", desc: "育種ゲノムデータを解析の前に点検する診断と、再現できるゲノム解析コードを整備する。" },
];

export const researchHighlights = [
  "北海道のアズキ品種間で観察される収量の遺伝子型と環境の相互作用（GEI）（日本育種学会第147回講演会、2025年）",
  "高温および干ばつ条件下における精密なフィールド試験のためのUAVおよびマルチスペクトルセンサーの活用（日本育種学会・日本作物学会北海道談話会会報、2021年）",
  "複数作物の衛星データの重ね合せによる圃場内低pH地点の判別（農業情報学会2024年度年次大会、2024年）",
];

export const publicProjects = [
  { name: "crop-variant-pipeline", description: "二倍体作物の変異検出とGSパネル作成のパイプライン。小豆の公開データで検証。" },
  { name: "crop-gwas-evidence", description: "二倍体作物のGWASエビデンス整理とマーカー評価。" },
  { name: "crop-genomic-selection", description: "ゲノム予測モデルの比較と再現性を検証する研究コード。" },
];
