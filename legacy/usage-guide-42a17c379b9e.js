(()=>{const o=`
    <section class="usage-guide-head">
      <h1>使い方</h1>
      <p class="usage-lead">育成条件・サポカから、取得スキル・必要SP・因子要件を整理。</p>
      <p class="usage-tours"><button type="button" class="ui-btn is-primary usage-tour usage-only-pc" data-skill-guide>本育成の使い方を見る</button><button type="button" class="ui-btn is-primary usage-tour needs-factors" data-factor-guide>因子管理の使い方を見る</button></p>
    </section>
    <section class="usage-flow" aria-label="基本の使い方">
      <article class="usage-step"><span>01</span><div><h2>条件設定</h2><p>上の帯でウマ娘・サポカ・脚質・シナリオ、コース名でレース条件を設定。<span class="usage-only-sp">下の「設定」からも可。</span></p></div></article>
      <article class="usage-step"><span>02</span><div><h2>スキル選択</h2><p>カードを押して取得・不取得を切り替え。<span class="usage-only-pc">必要SPの欄の「因子周回へ」で、この因子要件に合う編成を探せます。</span></p></div></article>
      <article class="usage-step"><span>03</span><div><h2>確認・保存</h2><p><span class="usage-only-pc">必要SPの欄から因子要件コピー・画像保存・QR読込・Xに投稿・編成を公開。</span><span class="usage-only-sp">下の「共有」から因子要件コピー・画像保存・QR読込・Xに投稿。</span></p></div></article>
    </section>
    <section class="usage-cards" aria-labelledby="usage-cards-title">
      <h2 id="usage-cards-title">カードの見方</h2>
      <p class="usage-cards-note">色は取得状態。押すと切り替え。金色は金スキル。<span class="usage-only-pc">アイコンにカーソルで効果表示。</span><span class="usage-only-sp">アイコンの長押しで効果文を表示。</span></p>
      <div class="usage-card-row skill-grid">
        <figure><div class="usage-card-demo"><article class="skill-card normal has-sources factor-candidate" aria-label="耐力キープ" role="group"><span class="skill-card-toggle" aria-hidden="true"></span><div class="skill-row"><div class="skill-main"><img class="emblem" alt="" src="./icons/skill-20021.png"><span class="skill-copy"><strong>スタミナキープ</strong></span></div></div><span class="skill-effect-popover" aria-hidden="true"><span class="skill-effect-summary">持久力回復1.5% 1位～5位</span></span><div class="skill-bottom"><div class="source-overlays"><span class="source-avatar character rose" aria-hidden="true"><img alt="" src="./icons/sources/cards/character-112901.webp?v=20261007-lossless1"><i>ア</i></span></div><div class="hint"><b>Lv 2</b></div><strong class="skill-cost">126<small>pt</small></strong></div></article></div><figcaption><b>青</b>取得＋因子要件</figcaption></figure>
        <figure><div class="usage-card-demo"><article class="skill-card normal has-sources " aria-label="夢への挑戦" role="group"><span class="skill-card-toggle" aria-hidden="true"></span><div class="skill-row"><div class="skill-main"><img class="emblem" alt="" src="./icons/skill-20011.png"><span class="skill-copy"><strong>夢への挑戦</strong></span></div></div><span class="skill-effect-popover" aria-hidden="true"><span class="skill-effect-summary">現在速度0.15m/s×3秒 順位不問</span></span><div class="skill-bottom"><div class="source-overlays"><span class="source-avatar character rose" aria-hidden="true"><img alt="" src="./icons/sources/cards/character-112901.webp?v=20261007-lossless1"><i>ア</i></span><span class="source-avatar support violet" aria-hidden="true"><img alt="" src="./icons/sources/cards/framed/support-30282.webp?v=20261031-sourceart2-face1"><i>エ</i></span></div><div class="hint"><b>Lv 5</b></div><strong class="skill-cost">90<small>pt</small></strong></div></article></div><figcaption><b>白</b>取得のみ</figcaption></figure>
        <figure><div class="usage-card-demo"><article class="skill-card normal has-sources dimmed" aria-label="臨機応変" role="group"><span class="skill-card-toggle" aria-hidden="true"></span><div class="skill-row"><div class="skill-main"><img class="emblem" alt="" src="./icons/skill-20051.png"><span class="skill-copy"><strong>臨機応変</strong></span></div></div><span class="skill-effect-popover" aria-hidden="true"><span class="skill-effect-summary">横移動速度0.25m/s×3秒 順位不問</span></span><div class="skill-bottom"><div class="source-overlays"><span class="source-avatar support violet" aria-hidden="true"><img alt="" src="./icons/sources/cards/framed/support-30282.webp?v=20261031-sourceart2-face1"><i>エ</i></span></div><div class="hint"><b>Lv 1</b></div><strong class="skill-cost">96<small>pt</small></strong></div></article></div><figcaption><b>灰色</b>取得しない</figcaption></figure>
      </div>
    </section>
    <section class="usage-news" aria-labelledby="usage-news-title">
      <h2 id="usage-news-title">お知らせ</h2>
      <div></div>
    </section>
    <section class="usage-guide-details">
      <details class="usage-more">
        <summary>その他の機能</summary>
        <dl class="usage-features">
          <div><dt>タブ</dt><dd>ウマ娘・コース・サポカなどの条件を、1枚ごとに自動保存（最大12枚）。「＋タブ」で今の条件を写して追加。PCは掴んで横に動かすと並べ替え、開いているタブを押すと名前を変更。以前のプリセットは、1件ずつタブに移動。</dd></div>
          <div class="usage-only-pc"><dt>要件比較</dt><dd>左のメニューから開く。同じウマ娘でサポカの違うタブを並べ、どの編成が優れているかを比べる。共通の因子要件（白）と、編成で変わる因子要件（編成ごとの色）・取得スキルを並べ、必要SP・件数と、サポカから拾えるスキルのSP・バ身・回復収支の差も表示（因子要件に入っているスキルは、サポカの分に含めない）。「区間ごとの収益」を押すと、コースのどこで何バ身稼げるかを、2つの編成まで重ねて波線で表示。差は「基準」（開いているタブ）との比較で、ほかのタブの名前を押すと、開くタブも一緒に替わる。「画像保存」で1枚の画像に。</dd></div>
          <div><dt>タブ（スマホ）</dt><dd>上のバーを左右にスワイプ、または「‹ ›」で切替。押すと一覧（追加・削除・名前の変更）。</dd></div>
          <div><dt>並び順</dt><dd>スキル一覧をカテゴリ順・バ身順・SP効率順に並べ替え。バ身の表示と並べ替えは、チャンミ・LoH条件のみ。</dd></div>
          <div><dt>デバフなしの大会</dt><dd>特殊ルール「デバフなし」の大会では、相手の速度・加速・持久力・視野などを下げるスキルは、取得しない状態が既定。育成ウマ娘の進化スキルになる金は、取得する状態が既定。</dd></div>
          <div><dt>ウマ娘のバ身順</dt><dd>育成ウマ娘の選択画面で、固有・進化スキルのバ身の合計順に表示。対象は、初期適性がコースのバ場・距離ともAで、固有と進化2つが有効なウマ娘の上位100人。ダートは、バ場適性を問わず上位50人（「ダートAのみ」で絞り込み可）。脚質は、適性がAのもの。Aが2つ以上あるウマ娘は、脚質別ではそれぞれに、全体ではバ身の大きいほうを表示。選ぶと、表示中の脚質に設定。バ身は、固有と進化を全部取って5000回走らせた平均（3月チャンミは1000回）。持久力切れと温存は起きない前提で、他のスキルとの重複や終盤接続は引かない。そのため、終盤加速のあるウマ娘は、スキル一覧のバ身より少し高く出る。終盤加速の前提（0.2m/s²×1.2秒。東京1600mは2.4秒）は、1〜3つから選択。多いほど、終盤加速のバ身は下がり、最高速に早く届くので、終盤の速度と全開スパート中の効果は上がる。チャンミ・LoH条件のみ。</dd></div>
          <div><dt>コース図（PC）</dt><dd>画面上部のコース条件の横の「コース図」で開閉。坂・直線・コーナー・フェーズ・ポジションキープ区間を表示。カーソルを合わせると、その地点の距離と%、各区間の範囲を表示。直線・コーナーの表記は数秒ごとに切り替わり、図を押しても切り替え可。</dd></div>
          <div><dt>履歴</dt><dd>開催を終えたチャンミ・LoHのバ身順・使用率・公開編成を表示。<span class="usage-only-pc">画面上部の右から。</span><span class="usage-only-sp">レース条件の画面から。</span>バ身順には、開催後に実装されたウマ娘も追加。使用率と公開編成は、2027年1月の大会から。</dd></div>
          <div><dt>サポカ編成</dt><dd>編成中のサポカを1回押すと対象になり、一覧から選ぶと入れ替え、もう1回押すと外す。並びは、友人・グループ、スピード、スタミナ、パワー、根性、賢さの順で、同じ種類の中は実装の新しい順。</dd></div>
          <div><dt>因子周回</dt><dd>因子要件を多く満たす編成を10案検索し、結果の下のボタンで続きの10案を表示。同数なら金スキルの多い順、次に要件のバ身の合計が大きい順（Tierを付けた要件が先。自由コースでは効果の大きい順）。「因子周回に使用するウマ娘：考慮する」では、ウマ娘の所持スキルとイベントで拾える分も数え、要件を多く満たすウマ娘を、合うサポカ6枚と一緒に1人1案ずつ表示。ドリームシナリオでは、目標レースや隠しイベントの分は数えない。<span class="needs-factors">「継承ウマ娘の因子面数：考慮する」では、因子管理で選んだ親と祖の因子を見て、並べ替える。因子要件はSP効率で絞らずに広く拾い、金スキルは、親2人に付いていない因子要件（バ身の大きいもの、SP効率の良いものほど先）に使う編成を優先。親に付いている因子要件は、白スキルで足りるとみなす。</span>持っていないサポカは、編成条件の「未所持サポカを選択」でまとめて設定。フレンドからのレンタルとして、1つの編成に1枚までは検索結果に出る（「レンタル」の印）。結果の画像を押しても未所持にでき、レンタルのサポカを押すと、次の検索から除外。どれも保存され、編成条件から戻せる。</dd></div>
          <div class="needs-factors"><dt>因子管理</dt><dd>自分の因子と、他人の因子を登録し、親を持ち替えたときの違いを比べる。<span class="usage-only-pc">左のメニューから開く。</span><span class="usage-only-sp">下の「因子管理」から開く。</span>因子は、この端末のブラウザの中だけに保存。ブラウザのデータを削除すると消えるため、「因子一覧」の「バックアップを保存」でファイルに残せる。</dd></div>
          <div><dt>Tier分類</dt><dd>因子要件を優先度別に分類。<span class="usage-only-pc">左のメニューから開き、ドラッグか複数選択で移す。</span><span class="usage-only-sp">スキル検索の横の「Tier」から開く。スキルを押して選び、下のTierを押すと移る。長押しで持ち上げて、Tierの上で離しても移る。</span></dd></div>
          <div><dt>おまけ（PC）</dt><dd>開幕ルミネセンスの要件を作成。画像は、スマホ向けとPC向けから選択。</dd></div>
          <div><dt>因子要件コピー</dt><dd>因子要件のみ、または全取得スキルをテキストでコピー。Tier未分類の因子要件は、バ身順（自由コースではカテゴリ順）。</dd></div>
          <div><dt>画像保存</dt><dd>因子要件のみ（継承固有も並ぶ）、または全取得スキルを画像で保存。チャンミ・LoH条件のときは、バ身付き。全取得スキルは、チャンミ・LoH条件のみ。スマホ向けは、スキルの数に合わせて、スマホの画面に収まる形に並べる。背景は、画面のライト・ダークと同じ。画像のQRコードには、その編成の設定がすべて入る。期限なし。</dd></div>
          <div><dt>QR読込</dt><dd>保存した画像のQRコードを読み、同じ編成を反映。<span class="usage-only-sp">写真から画像を選択。</span><span class="usage-only-pc">画像の選択のほか、ドラッグ・貼り付け（Ctrl+V）も可。</span>XやDiscordで受け取った画像も可。ただし、小さく縮んだ画像は読めないことがある。カメラで読むと、別のタブに表示。</dd></div>
          <div><dt>Xに投稿</dt><dd>文の入った投稿画面を表示。画像はコピーされるので、投稿画面で貼り付け。</dd></div>
          <div class="crowd-sends"><dt>公開編成</dt><dd>チャンミ・LoH条件の編成を、コメント付きで公開（1日10件まで）。詳細設定<span class="usage-only-pc">の「公開情報」</span>に並び、押すと本育成に反映。反映されると、いいねが増加（1台につき1回）。自分の分は、大会が終わるまで、公開した端末から取り消し可。開催を終えた大会の分は、履歴に残る。</dd></div>
          <div><dt>継承固有</dt><dd>チャンミ・LoH条件では、「継承固有」のスキルカード<span class="usage-only-pc">か、画面上部の「継承固有」</span>を押して、継承する固有をバ身順の一覧から選択可。中距離・長距離は、エピファネイア（逃げ・先行）とステイゴールド（差し・追込）の進化継承、東京1600mは、アングリング×スキーミング（逃げ）と「つぼみ、ほころぶ時」（先行・差し）、「一心一意」（追込）が既定。取得数は0〜6から選択。中身を選ばず、数だけの取得も可。検索と、効果・発動位置・順位での絞り込みも可。順位の条件は、チャンミは9人立て、LoHは12人立てで計算。</dd></div>
          <div><dt>ヒントLv</dt><dd>サポカ・継承固有・因子要件のヒントLvを変更。PCは一覧上部、スマホは検索欄右の「ヒント」。</dd></div>
        </dl>
      </details>
      <details class="usage-more">
        <summary>バ身の計算</summary>
        <dl class="usage-features">
          <div><dt>目安</dt><dd>チャンミ・LoHのコースを単走し、スキルなしとのゴール差をバ身に換算。相手・発動位置・ステータスで変動。</dd></div>
          <div><dt>前提</dt><dd>賢さ1600・根性1300・他はカンスト。バ場A・距離S・脚質A、絶好調、固有Lv5。スタミナ切れなし。</dd></div>
          <div><dt>発動条件</dt><dd>取得スキルは、賢さ判定での不発を考えず、必ず発動する前提。順位条件も満たすものとし、ランダム発動は平均。</dd></div>
          <div><dt>出遅れ</dt><dd>集中力・コンセントレーションとその進化は、スタートの遅れの差をバ身に換算。ルーラーシップは進化スキルで出遅れるため、2000〜2500mの芝では、固有は走行距離50〜51%で発動する前提。</dd></div>
          <div><dt>序盤（逃げ）</dt><dd>スタート加速は、他のスタート加速の白スキル（先駆け・地固め・一番乗りなど、同じ系統は除く）を積んだ前提。</dd></div>
          <div><dt>序盤（逃げ以外）</dt><dd>逃げがいる前提。序盤速度はPDM解除込み（最大0.6バ身）、スタート加速はPDMで消える分を除外。</dd></div>
          <div><dt>終盤加速</dt><dd>中距離・長距離は、既定のエピファネイア・ステイゴールドの進化継承、東京1600mは、アングリング×スキーミング（逃げ）と「つぼみ、ほころぶ時」（先行・差し）、「一心一意」（追込）を持ち、終盤開始と同時に発動する前提で計算。他の終盤加速との重複と、終盤接続の分を下げて表示。速度のあとに終盤加速が出る固有・進化・金も対象。</dd></div>
          <div><dt>終盤接続</dt><dd>終盤に入る瞬間まで残る速度スキルの効果。接続量が多いほど終盤加速のバ身が下がる。終盤加速のバ身は、取得中のスキルのうち、接続する可能性があるものを考慮して計算。すべて発動する前提のため、接続は実戦より多めに、その分、終盤加速は実戦より少し低めに出る。</dd></div>
          <div><dt>継承固有</dt><dd>「所持スキル発動前提」は、選んでいるスキルがすべて発動する前提で、最後に足したときのバ身。「全て未考慮」は、ほかのスキルを数えないバ身。前者は、終盤加速どうしの重なりで大きく、坂のあとの再加速や、同じ位置で発動する速度との重なりで少し下がる。終盤開始直後に発動する速度は、加速が多いほど上がる。先行・差し・追込で、スタート直後に発動する速度には、PDM解除の分も入る。PDM解除は1回だけなので、ウマ好みなど、先に解除するスキルを取っていれば除く。</dd></div>
          <div><dt>賢さ緑</dt><dd>取得する金・進化・固有の速度スキルが多いほど高く表示。</dd></div>
          <div><dt>上位に含む</dt><dd>金・進化スキルを取得すると、下位スキルのバ身は上位にまとめる。</dd></div>
          <div><dt>バ身なし</dt><dd>回復・デバフは効果のみ。発動しないスキルは「発動なし」。レーン移動スキルは評価が難しいため、並べ替えの順位からも除外。</dd></div>
          <div><dt>SP効率</dt><dd>100ptあたりのバ身。金スキルは下位の白込み。</dd></div>
        </dl>
      </details>
      <details class="usage-more">
        <summary>初期設定・自動判定</summary>
        <ul>
          <li>設定はタブごとにブラウザへ自動保存。</li>
          <li>継承固有は6種類を初期取得。</li>
          <li>ウマ娘を変更すると、脚質も所持スキルに合うものへ自動で変更。</li>
          <li>脚質・距離・コースに合わないスキルは、自動で「取得しない」。</li>
          <li>チャンミ・LoH条件の白スキル・パッシブは、バ身と必要SPをもとに初期取得を判定。</li>
          <li>季節ウマ娘・右回り・左回りなどスピード系パッシブと、直線・コーナー系白スキルは◎で計算（必要SPは下位の○込み、外枠得意は対象外）。</li>
          <li>イベント・因子の両方で取れるスキルは、青（因子要件）→白（イベント）→灰色（取得しない）の順に切り替え。カード左上の「イベント／因子」でも選択可。</li>
          <li>「選択」の付くスキルは、イベントの選択肢でどれか1つだけ取得。</li>
          <li>進化できる金スキルは、金→進化→灰色（取得しない）の順に切り替え。カード左上の「金／進化」でも選択可。必要SPは同じ。ウマ娘の進化は2つ（覚醒Lv7は3つ）、シナリオの進化は2つまで。</li>
          <li>ウマ娘の進化は、最初から進化後で表示。選択中のコース・脚質で発動しない進化は、金のまま。</li>
          <li>育成ウマ娘の所持スキル・シナリオスキル・サポカ金スキルのヒントLvは取得元の値で固定。</li>
        </ul>
      </details>
    </section>
    <button class="usage-return" type="button">本育成へ</button>
    <section class="usage-rights-note" aria-labelledby="usage-rights-title">
      <h2 id="usage-rights-title">注意事項</h2>
      <p>本サイトはウマ娘 プリティーダービーの非公式ファンサイトです。Cygamesおよび関連各社による提供・監修・公認を受けていません。ゲーム内の名称・画像などの権利は各権利者に帰属します。</p>
      <p>スキル効果・取得条件・必要SPなどは、最新でない場合があります。</p>
      <p class="crowd-sends">「ウマ娘使用率」などの集計のため、見ている大会・ウマ娘・脚質・サポカと、反映した公開編成を送信します（チャンミ・LoH条件のみ）。名前や端末を特定する情報は送信しません。因子の読み取りで「誤検知報告」を押したときは、因子名の切り抜き・読み取り結果と、入力した内容を送信します。「ご意見・ご要望」では、入力した内容だけを送信します。</p>
    </section>
    <section class="usage-rights-note needs-factors" aria-labelledby="usage-license-title">
      <h2 id="usage-license-title">ライセンス</h2>
      <p>因子の誤検知の確認に、<a href="https://umacapture.com" target="_blank" rel="noopener noreferrer">umacapture</a>様の認識モデルを使用しています。</p>
      <p>umacapture　Copyright (c) 2022 umasagashi　<a href="/licenses/umacapture/LICENSE.txt" target="_blank" rel="noopener">MIT License</a></p>
    </section>
    <section class="usage-feedback" aria-labelledby="usage-feedback-title">
      <h2 id="usage-feedback-title">ご意見・ご要望・不具合の報告</h2>
      <p><button type="button" class="ui-btn is-primary" data-voice>サイトから送る</button><a class="ui-btn" href="https://x.com/unrysk" target="_blank" rel="noopener noreferrer">X　@unrysk</a></p>
    </section>
    <p class="usage-last-updated">最終更新日：2027年1月1日</p>`,n=()=>{const i=document.querySelectorAll(".topbar nav a"),r=document.querySelector("main.planner-main");if(i.length<2||!r)return!1;let s=document.querySelector("main.usage-guide");s||(s=document.createElement("main"),s.className="usage-guide",s.id="usage-guide",s.innerHTML=o,s.hidden=!0,r.after(s),window.dispatchEvent(new Event("uma:guide")));const[e,t]=i,l=()=>{const d=!s.hidden;document.body.classList.toggle("showing-usage-guide",d),document.querySelectorAll(".mobile-plan-actions").forEach(a=>{a.hidden=d,d?a.style.setProperty("display","none","important"):a.style.removeProperty("display")})},c=d=>{const a=d==="guide";r.hidden=a,s.hidden=!a,l(),e.classList.toggle("active",!a),t.classList.toggle("active",a),e.setAttribute("aria-current",a?"false":"page"),t.setAttribute("aria-current",a?"page":"false"),window.scrollTo({top:0,behavior:"smooth"})};return e.dataset.usageGuideBound||(e.href="#skill-selection",t.href="#usage-guide",e.dataset.usageGuideBound="true",t.dataset.usageGuideBound="true",e.addEventListener("click",d=>{d.preventDefault(),c("skills")}),t.addEventListener("click",d=>{d.preventDefault(),c("guide")}),s.querySelector(".usage-return").addEventListener("click",()=>c("skills")),new MutationObserver(l).observe(document.body,{childList:!0,subtree:!0}),new MutationObserver(l).observe(s,{attributes:!0,attributeFilter:["hidden"]})),l(),!0};if(!n()){const i=new MutationObserver(()=>{n()&&i.disconnect()});i.observe(document.body,{childList:!0,subtree:!0})}})();
