import { FIRST_PAYMENT, PLAN, TAX_LABEL, yen } from "@/config/vista";

/** 「はじめてのお支払い」（ホーム・料金・流れページ共通） */
export default function FirstPayment({ title = "はじめてのお支払い", style }: { title?: string; style?: React.CSSProperties }) {
  return (
    <div className="price-first" style={style}>
      <b>{title}</b>
      <dl className="first-pay">
        <dt>処方ありの場合</dt>
        <dd>
          <strong>
            {yen(FIRST_PAYMENT.withPrescription)}（{TAX_LABEL}）
          </strong>
          <small>
            月額{yen(PLAN.monthly)}＋送料{yen(PLAN.shippingFee)}＋システム利用料{yen(PLAN.systemFee)}
          </small>
        </dd>
        <dt>処方なしの場合</dt>
        <dd>
          <strong>
            {yen(FIRST_PAYMENT.withoutPrescription)}（{TAX_LABEL}）
          </strong>
          <small>システム利用料のみ（診察料はかかりません）</small>
        </dd>
      </dl>
      <span className="small-note">
        システム利用料は再診時を含め、診察のたびにかかります。LINE追加・予約の時点では費用は発生しません。
      </span>
    </div>
  );
}
