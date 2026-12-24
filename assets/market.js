// Series are synthetic. The forecast uses a least-squares trend on three annual observations.
const samples = [
  [
    "Мука пшеничная",
    "1101001500",
    300,
    3600,
    2700,
    "Фитосанитарный сертификат",
    [
      [510, 550, 620],
      [340, 397, 430],
      [170, 184, 199],
    ],
  ],
  [
    "Масло подсолнечное",
    "1512119109",
    840,
    1500,
    960,
    "Пищевой сертификат",
    [
      [210, 224, 270],
      [550, 630, 770],
      [170, 166, 180],
    ],
  ],
  [
    "Медь рафинированная",
    "7403110000",
    7600,
    550,
    130,
    "Сертификат качества",
    [
      [84, 81, 90],
      [660, 690, 780],
      [200, 221, 222],
    ],
  ],
];
const corridors = [
  ["Узбекистан", "Сарыагаш · ж/д", 0, 22, "Россия"],
  ["Китай", "Достык · ж/д", 5, 33, "Монголия"],
  ["ОАЭ", "Актау · мультимодальный", 7, 44, "Турция"],
];
function markets() {
  return (
    info(
      "Исходные данные — синтетические ряды за 2023–2025 гг. Прогноз на 2026 год строится по линейному тренду. Сверьте тарифы и условия поставки у специалиста.",
      true,
    ) +
    card(
      "Экспортный потенциал",
      '<div id="market" class="grid">' +
        fields(
          {
            item: ["Товар", samples.map((s, i) => [i, s[0]])],
            volume: ["Доступный объём, т", "number"],
            cost: ["Себестоимость, $/т", "number"],
            destination: [
              "Страна",
              [["", "Все"], ...corridors.map((c) => c[0])],
            ],
          },
          {
            volume: U.profile.capacity || 450,
            cost: 220,
            item: Math.max(
              0,
              samples.findIndex((s) => s[1] == U.profile.hs),
            ),
          },
        ) +
        "</div>",
    ) +
    '<div class="stack" id="forecast"></div>' +
    card(
      "Экспертные заключения",
      S.reviews
        .slice()
        .reverse()
        .map((r) =>
          item(
            "<b>" +
              h(r.author) +
              "</b> · " +
              dt(r.time, true) +
              "<p>" +
              h(r.data.msg) +
              "</p><details><summary>Снимок расчёта</summary>" +
              h(r.data.report) +
              "</details>",
          ),
        )
        .join("") || empty,
    )
  );
}
function calculate() {
  let field = (k) => $("#market [name=" + k + "]").value,
    [product, hs, price, production, local, certificate, series] =
      samples[+field("item")],
    capacity = Math.min(1e9, Math.max(0, +field("volume"))),
    cost = Math.min(1e9, Math.max(0, +field("cost"))),
    available = (production - local) * 1000;
  market = series
    .map((x, i) => {
      let [country, route, tariff, risk, competitor] = corridors[i],
        forecast = Math.round((x[0] + x[1] + x[2]) / 3 + x[2] - x[0]),
        quote = Math.round(price * [1, 1.16, 1.27][i]),
        freight = Math.round(price * [0.04, 0.1, 0.22][i]),
        margin = +(quote * (1 - tariff / 100) - cost - freight).toFixed(2),
        volume = Math.min(available, forecast * 10, capacity),
        potential = Math.round(volume * margin * (1 - risk / 100));
      return {
        Товар: product,
        "ТН ВЭД": hs,
        Страна: country,
        "Спрос 2023–2025, тыс. т": x.join(" / "),
        "Прогноз, тыс. т": forecast,
        Конкурент: competitor,
        Маршрут: route,
        Требования: certificate,
        "Тариф, %": tariff,
        "Цена, $/т": quote,
        "Доставка, $/т": freight,
        "Себестоимость, $/т": cost,
        "Маржа, $/т": margin,
        "Риск, %": risk,
        "Объём, т": volume,
        "Потенциал, $": potential,
      };
    })
    .filter((r) => !field("destination") || field("destination") == r["Страна"])
    .sort((a, b) => b["Потенциал, $"] - a["Потенциал, $"]);
  let best = market[0];
  const forecastKey = "Прогноз, тыс. т";
  const fmt = (v) => (typeof v === "number" ? v.toLocaleString(lang) : h(v));
  const high = Math.max(...market.map((r) => r[forecastKey]));
  const indicators = [
    "Потенциал, $",
    "Маржа, $/т",
    "Объём, т",
    "Риск, %",
    "Цена, $/т",
    "Тариф, %",
    "Доставка, $/т",
    "Себестоимость, $/т",
    "Спрос 2023–2025, тыс. т",
    forecastKey,
    "Конкурент",
    "Маршрут",
    "Требования",
  ];
  let comparison =
    '<div class="scroll" role="region" tabindex="0" aria-label="' +
    tr("Сравнение рынков") +
    '"><table class="comparison"><thead><tr><th scope="col">' +
    tr("Показатель") +
    "</th>" +
    market.map((r) => '<th scope="col">' + h(r.Страна) + "</th>").join("") +
    "</tr></thead><tbody>" +
    indicators
      .map(
        (k) =>
          '<tr><th scope="row">' +
          tr(k) +
          "</th>" +
          market.map((r) => "<td>" + fmt(r[k]) + "</td>").join("") +
          "</tr>",
      )
      .join("") +
    "</tbody></table></div>";
  $("#forecast").innerHTML =
    card(
      product + " · " + hs,
      kv({
        "Производство РК, тыс. т": fmt(production),
        "Внутреннее потребление, тыс. т": fmt(local),
        "Свободный остаток, т": fmt(available),
      }) +
        info(
          best["Потенциал, $"] > 0
            ? "Приоритетный рынок · " +
                best["Страна"] +
                " · " +
                fmt(best["Объём, т"]) +
                " т. Проверьте сертификат и запросите ставку перевозчика."
            : "При заданных условиях поставка не рекомендована.",
        ),
    ) +
    card(
      "Прогноз спроса, тыс. т",
      '<div class="bars">' +
        market
          .slice()
          .sort((a, b) => b[forecastKey] - a[forecastKey])
          .map(
            (r) =>
              '<div><div class="between"><span>' +
              h(r.Страна) +
              "</span><b>" +
              fmt(r[forecastKey]) +
              '</b></div><div class="bar"><div style="width:' +
              Math.round((r[forecastKey] / high) * 1000) / 10 +
              '%"></div></div></div>',
          )
          .join("") +
        "</div>",
    ) +
    '<section class="card market-table"><div class="between"><h2>' +
    tr("Сравнение рынков") +
    '</h2><div class="actions">' +
    btn("CSV", "csv", "download") +
    btn("PDF", "print", "printer") +
    (R >= 1 && R <= 4 ? btn("Подтвердить", "expert", "check") : "") +
    "</div></div>" +
    comparison +
    "<small>Объём ограничен остатком, возможностями компании и 1% прогноза спроса. Потенциал равен марже × объёму × (1 − риск).</small></section>";
  translate($("#forecast"));
}
function marketCSV() {
  let csv = [Object.keys(market[0]), ...market.map((r) => Object.values(r))]
    .map((r) => r.join(";"))
    .join("\r\n");
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff" + csv], { type: "text/csv" }),
  );
  a.download = "markets-demo.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
