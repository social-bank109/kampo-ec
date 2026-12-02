/** お支払いに関する注釈（ホーム・料金・流れページ共通）。合計金額は表示しない */
export default function FirstPayment({ style }: { style?: React.CSSProperties }) {
  return (
    <ul className="price-first price-notes" style={style}>
      <li>※別途、送料と診察料・システム利用料がかかります。</li>
      <li>※処方ができないと医師が判断した場合も、診察料・システム利用料はかかります。</li>
    </ul>
  );
}
