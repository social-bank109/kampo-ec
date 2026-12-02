import { PLAN, yen } from "@/config/vista";

/** お支払いに関する注釈（ホーム・料金・流れページ共通）。合計金額は表示しない */
export default function FirstPayment({ style }: { style?: React.CSSProperties }) {
  return (
    <ul className="price-first price-notes" style={style}>
      <li>
        ※別途、送料{yen(PLAN.shippingFee)}と診察料・システム利用料{yen(PLAN.systemFee)}がかかります。
      </li>
      <li>※処方ができないと医師が判断した場合も、診察料・システム利用料はかかります。</li>
    </ul>
  );
}
