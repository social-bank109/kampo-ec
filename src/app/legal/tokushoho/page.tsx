import LegalPage from "@/components/LegalPage";
import { FIRST_PAYMENT, PLAN, yen } from "@/config/vista";

export const metadata = { title: "特定商取引法に基づく表記" };

// TODO: LEGAL_REVIEW — 本文は既存表記を維持。プラン名の変更（お試しプラン→美容漢方プラン）、
// 所在地・電話番号の表示方法、契約・請求主体（提携医療機関／当社）の明記は docs/vista-legal-diff.md を参照。
export default function Page() {
  return (
    <LegalPage title="特定商取引法に基づく表記" kicker="Tokushoho" toc={false}>
      <dl className="legal-dl">
        <dt>事業者名</dt>
        <dd>株式会社Social Bank</dd>
        <dt>所在地</dt>
        <dd>請求があった場合に遅滞なく開示します。</dd>
        <dt>連絡先</dt>
        <dd>お問い合わせフォームよりご連絡ください。</dd>
        <dt>販売価格</dt>
        <dd>
          {PLAN.name}（利用規約上の名称：{PLAN.legacyName}） 月額{yen(PLAN.monthly)}（税込）（料金ページに記載）。診察料は無料です。
        </dd>
        <dt>商品代金以外の必要料金</dt>
        <dd>
          送料 {yen(PLAN.shippingFee)}（税込）／お届け1回ごと。システム利用料 {yen(PLAN.systemFee)}（税込）／診察1回ごと（初診・再診とも。処方がない場合もかかります）。
          初回のお支払いは、処方ありの場合 {yen(FIRST_PAYMENT.withPrescription)}（税込）、処方なしの場合 {yen(FIRST_PAYMENT.withoutPrescription)}（税込）です。
        </dd>
        <dt>支払方法</dt>
        <dd>クレジットカード等（実装時に確定）</dd>
        <dt>支払時期</dt>
        <dd>診療料および処方代は、診療確定後にご請求します。</dd>
        <dt>役務提供時期</dt>
        <dd>
          診療・処方確定後、原則として最短翌々日以降に発送します。初回は原則30日分、継続後は原則3か月ごとの診察・90日分のまとめ発送となります。
        </dd>
        <dt>返品・キャンセル</dt>
        <dd>医薬品の性質上、原則として返品・キャンセルはお受けできません。</dd>
      </dl>
    </LegalPage>
  );
}
