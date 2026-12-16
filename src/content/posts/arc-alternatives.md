---
title: Arcブラウザの移行先を求めて
description: Arc で気に入っていた機能を軸に、Ardia、Vivaldi、Chrome、Dia を試して移行先を探した。
date: 2026-12-07
tags: [browser, arc]
emoji: 🧭
draft: false
---

> [!INFO]
> この記事は [ミライトデザインアドベントカレンダー2026](https://qiita.com/advent-calendar/2026/miraito-inc) の6日目の記事です!!  
> 5日目は mari さんの [「ソフトウェアテストの原則」とは？](https://qiita.com/otk_m_1649/items/abc702b67e6c3059b365) でした。

好きなブラウザのショートカットキーは ⌘ SHIFT A ❗  
**結論**: Arc の後継の Dia か、OSS の Ardia が良き❗

## Arc から移行する理由

Arcの公式アカウントがArcを2026年12月22 日に終了すると発表したため。

<blockquote class="twitter-tweet" data-theme="dark" data-dnt="true">
<p>We've decided to sunset Arc on December 22, 2026.</p>
<a href="https://twitter.com/arcinternet/status/2113301454597640570">@arcinternet の投稿</a>
</blockquote>

公式からは Dia への移行が案内されており、パスワード、ブックマーク、拡張機能、履歴、Spaces、Folders、Tab Groups を Arc から引き継ぐことができる。

The Browser Company は 2025 年 5 月に Arc の開発を止めて Dia に注力し、2025 年 9 月には Atlassian が The Browser Company を買収すると発表していた。

<small>参照: [Letter to Arc members 2025](https://browsercompany.substack.com/p/letter-to-arc-members-2025)、[Atlassian のブログ](https://www.atlassian.com/blog/company-news/atlassian-acquires-the-browser-company)</small>

## Arc Browserとは

公式サイト: <https://arc.net/>

Arc は今までのブラウザでの体験をまるっと変えてくれたブラウザである。

その人気っぷりは、Arc の移行先の候補をリスト化するサイト [arclikes.com](https://arclikes.com/) が出てくるほどである。
リストにはないが、[Zigzag](https://zigzagbrowser.com/) というブラウザもあるらしい。

<blockquote class="twitter-tweet" data-theme="dark" data-dnt="true">
<a href="https://twitter.com/matsuu/status/2126941026594222456">@matsuu の投稿</a>
</blockquote>



### Arcブラウザの好きポイント

- 仕事用と個人用など、アカウントごとに分けたプロファイルを 1 つのウィンドウで切り替えられる

![Arc で、1 つのウィンドウのままプロファイルを切り替える](./arc-alternatives/arc-profiles.gif)

- 縦タブ
  - タブの表示/非表示の切り替え（⌘S）
  - ピン留め（⌘D）
  - ピン留めしたタブ以外を時間経過で削除（Auto Archive）
  - お気に入りのタブでタブの位置を固定化（Favorites）
  - PRのタブの自動反映（Live Folders）

![Arc のサイドバーの Live Folders（Pull Requests）。プルリクエストがタブとして並ぶ](./arc-alternatives/arc-live-folders.png)

タブ=タスクの状態管理 といった使い方ができるのがお気に入り

- ⌘T で検索バーが画面の真ん中にポップアップ
  - 作業を始めるときに視線を動かさなくていい。
  なぜタブを開くたびに、視線を画面の上端まで持っていかないといけないのか
  - やっぱ検索するの止めた!ってなったとに空タブが残らない

![Arc で ⌘T を押すと、画面の真ん中に入力欄が開く](./arc-alternatives/arc-command-bar.png)

- [Alt-Tab](https://github.com/lwouis/alt-tab-macos) のようなタブの切り替え（Ctrl+Tab）
  - 今のタブと前に見ていたタブを順に切り替えられる
  - 切り替えるときに直近の 5 つのタブがプレビュー付きで表示される  
  5 つ以上前のタブを頻繁に見ることはないので探す時間が短くなる

![Arc で Ctrl+Tab を押すと、直近のタブがプレビュー付きで並ぶ](./arc-alternatives/arc-tab-switcher.png)

### 求めるブラウザの姿

最高のブラウザ体験に必要な要素は以下のものだと考えている。

- 視線の動きが最小限
- タブを管理する機能が豊富
- タブを楽に探せる
- ショートカットキーを変更できる

これらを満たすブラウザに移行したい。

## 移行先の候補

とりあえず目についた次の 4 つを試してみた。

- Ardia
- Vivaldi
- Chrome
- Dia

| | Ardia | Vivaldi | Chrome | Dia |
| --- | --- | --- | --- | --- |
| 1 つのウィンドウでプロファイルを切り替える | ○ | × | × | ○ |
| 縦タブ | ○ | ○ | ○ | ○ |
| ピン留め | ○ | ○ | ○ | ○ |
| 時間が経つとタブを片づける | ○ | × | × | ○ |
| Live Folders | ○ | × | × | ○ |
| ⌘T で真ん中に入力欄 | ○ | ○ | × | ○ |
| Alt-Tab のようなタブの切り替え | ○ | ○ | × | ○ |

### Ardia

公式サイト: <https://ardia.dev/>

Ardia は Arc のサイドバーと Dia の作りを取り入れた OSS の Chromium ベースのブラウザ。かなり Arc に近い。

Arc との違いは Live Folders を使うのに GitHub の Personal Access Token（PAT）を設定する必要があり、初期設定が手間なくらい。ピン留めのショートカットは ⌥⇧⌘D で、⌘D はブックマークになっている。ショートカットは設定で変えられる。

![Ardia のウィンドウ。サイドバーにピン留めしたタイルとタブが並ぶ](./arc-alternatives/ardia-window.webp)

<small>画像の出典: [Ardia の README](https://github.com/ardia-browser/ardia)</small>

Ardia は、開いたタブを元のタブの下にまとめてくれる。⌘ + クリックで開いたタブは元のタブのグループに入り、グループは折りたためる。Dia もこの機能に対応している。

![Ardia の縦タブ。開いた元のページごとにタブがグループにまとまっている](./arc-alternatives/ardia-tab-groups.png)

見送った理由は次の 2 つ。

- 新しいタブを開くときや、タブを切り替えるときの動作が重い
- Chromium の新しいバージョンにどれだけ早く追従できるか分からない
  - 上流のバージョンより遅れていると、週に 1 回動くワークフローが自動で [issue](https://github.com/ardia-browser/ardia/issues/3991) を立てているので、追従の仕組みは整ってきていそう

### Vivaldi

公式サイト: <https://vivaldi.com/>

設定項目が多く、細かく設定させていただける。

- タブの表示やレイアウトなど、UI の選択肢が豊富
- サイドバーで X を開けて捗る

![Vivaldi のサイドバー（右）で X を開き、左のタブで検索結果を見ている](./arc-alternatives/vivaldi-sidebar.png)

- RSS に対応している
- Ctrl+Tab で、最近使った順にタブを切り替えられる。切り替えるときの表示は、プレビューが中心の形と、リストとプレビューの形から選べる

![Vivaldi で Ctrl+Tab を押すと、最近使った順にタブのプレビューが並ぶ](./arc-alternatives/vivaldi-tab-cycler-preview.png)

![Vivaldi で Ctrl+Tab を押すと、最近使った順のタブのリストとプレビューが出る](./arc-alternatives/vivaldi-tab-cycler.png)

- ⌘T にクイックコマンドを割り当てると、Arc のように画面の真ん中に入力欄が出る。設定のクイックコマンドで「新しいタブでリンクを開く」を有効にすると、開いたページは新しいタブに出る。Esc で閉じれば、空のタブは残らない

![Vivaldi で ⌘T を押すと、ページの上にクイックコマンドの入力欄が開く](./arc-alternatives/vivaldi-quick-commands.png)

見送った理由は、1 つのウィンドウでプロファイルを切り替えられないこと。
設定画面の見易さや項目の多さは断トツで良かった。
プロファイル切り替えよりも優先したい機能あればメインになりうるので、誰か私にVivaldi布教記事を頼む。

### Chrome

このご時世 Chrome が安心かなと思ったのだが、かゆいところに手が届かない。  
縦タブには対応している。

<small>参照: [Chromeの垂直タブ機能を有効化する](https://zenn.dev/naopusyu/articles/f1381ed7341574)</small>

見送った理由は次のとおり。

- 1 つのウィンドウでプロファイルを切り替えられない
- Alt-Tab のようなタブの切り替えができない  
  タブサイクラーの拡張機能はあるが、プレビューが無いので代用は難しそう
- タブのリネーム不可
- タブを完全には非表示にできずアイコンが残ってしまう

![Chrome の縦タブをたたんでも、左にタブのアイコンが残る](./arc-alternatives/chrome-vertical-tabs.png)

- タブをグループにまとめるショートカットを変更できない
- 拡張機能で Arc に寄せたタブを追加できるが、元の Chrome のタブを非表示にできないのでタブのバーが 2 つになってしまう
- 新しいタブを作ると入力欄が上に来てしまう。検索をやめたときに空のタブが残る

> [!INFO]
> Chrome を Arc に寄せるのは無理そう。

### Dia

公式サイト: <https://www.diabrowser.com/>

リリースされた当初にはなかった縦タブがいつの間にか追加されていた。

Arc の後継とあってサクサク動く。Arc からサクッと移行できるので試すハードルが低い。  
久しぶりに使ったら使用感がArcに近づいていてビックリ。

- 基本的な機能はArcとほぼ同じで、有料プランに課金するとAI機能が使える。
- MTGの時間になるとポップアップがでてここからMeetに参加できる

![Dia で会議の時間になると出るポップアップ。Join Meet から Google Meet に参加できる](./arc-alternatives/dia-meeting-popup.png)

#### Esc で空のタブを閉じられない

Dia 1.60.0 の[リリースノート](https://www.diabrowser.com/changelog/mac/1-60-0)には「Close Empty New Tab Pages with Escape」とあり、空の新しいタブを Esc で閉じられるようになったらしい。Arc の ⌘T のように、検索をやめたときに空のタブが残らなくなると期待したが、手元の 1.60.1 では閉じなかった。

次のことを試したが、どれも変わらなかった。

- Dia を再起動する
- Esc を 2 回押す
- 入力ソースを ABC にする
- Karabiner-Elements の設定を外す

リリースノートには設定や段階的な公開については書かれていない。

#### DiaTweaks

[DiaTweaks](https://github.com/JaceThings/DiaTweaks) は Dia にパッチを当てて機能を足す非公式のツール。Open New Tabs in Command Bar を有効にすると、新しいタブを Arc のように今のページの上のコマンドバーとして開ける。結果を選ぶと新しいタブで開き、Esc か ⌘T をもう一度押すと元のページに戻る。

![DiaTweaks を入れた Dia で ⌘T を押すと、今のページの上にコマンドバーが開く](../../assets/posts/arc-alternatives/dia-tweaks-command-bar.png)

Dia本体で空の新しいタブを閉じれるようになるまではこちらを利用する。

#### ⌘D でピン留めする

Arc では ⌘D で今のタブをピン留めでき、ピン留めしたタブは Auto Archive で消えない。Dia の標準のショートカットは Arc と割り当てが違う。

| ショートカット | Dia の標準の動き |
| --- | --- |
| ⌘D | ブックマークに追加する（Add to Bookmarks…） |
| ⇧⌘D | Favorites に追加する（Tabs > Pin） |

DiaTweaks の Pin Tab Shortcut を有効にすると、Arc と同じように ⌘D でタブをピン留めできる。もう一度押すとピン留めが外れる。初期設定ではオフで、有効にすると ⌘D でブックマークに追加できなくなる。


## 最後に

Chrome を Arc に寄せるのはムズかったので当面は Dia を使っていく。
OSSの中ではArdiaが最も使用感がArcに近かったので今後に期待したい。

ブラウザを移行するハメになったりするから、Chrome を使っておけばいいじゃん、という声もあると思う。

それでも、既存の UI の制限を受け入れて縛られるくらいなら新しいものをキャッチアップしたほうが総合的なコストは低いし、手段の引き出しも増える。  

だから、たぶんブラウザ探しの旅は止められないと思う。

---

## 追伸

Xで教えてもらったブラウザも試してみた。
実際のユーザーの声ってありがたいネ。

### Cra

ほぼArcの機能がある。
Live foldersも設定不要で、GitHub以外とも連携できるのが魅力。

![Cra で Space を右クリックしたメニューの Live Folders。連携先は Azure DevOps、GitHub、GitLab、Jira、RSS フィードで、Arc よりも種類が多い](./arc-alternatives/cra-live-folders-menu.png)

拡張機能をピン留めすることもできるので拡張機能を多用する人にはありがたい。

![Cra のサイドバーの上に、拡張機能のアイコンをピン留めして並べられる](./arc-alternatives/cra-pinned-extensions.png)

設定（⌘,）の Links にある「Links from other apps open in Little Window」が ON だと、Slack などほかのアプリで踏んだリンクが Little Window（小さいウィンドウ）で開き、⌘O でタブに開き直す手間がかかる。OFF にすると、最初から普通のタブで開く。

![Cra の設定の Links。「Links from other apps open in Little Window」を OFF にすると、ほかのアプリのリンクが新しいウィンドウではなくタブで開く](./arc-alternatives/cra-little-window-setting.png)

#### 設定ファイル

Cra は設定を `~/Library/Application Support/Cra/settings.json` に JSON で保存している。中には `tabHeight` や `autoPictureInPicture` のように、設定画面の項目に当たりそうなキーが150個ほど並ぶ。設定を変えるたびに Cra がこのファイルを書き直し、直前の内容を `settings.json.bak` に残す。ショートカットキーを変えるキーは見当たらなかった。

Arc と Dia にはこうした設定をまとめたファイルがない。

| ブラウザ | 設定の置き場所 | 中身 |
| --- | --- | --- |
| Cra | `~/Library/Application Support/Cra/settings.json` | 設定画面の項目に当たりそうなキー |
| Arc | `defaults` の `company.thebrowser.Browser` と `~/Library/Application Support/Arc/Storable*.json` | ウィンドウの位置や内部のフラグ、サイドバーやアーカイブの状態。ショートカットキーの上書きは `StorableKeyBindings.json` |
| Dia | `defaults` の `company.thebrowser.dia` | ウィンドウや PiP の位置 |

dotfiles で設定を管理するなら Cra が一番扱いやすい。ただしシンボリックリンクにした `settings.json` は使えない。Cra 0.1.69 で試すと、起動しただけでリンクが `settings.json.bak` に移され、同じ内容の普通のファイルが `settings.json` に書かれた。終了するとこの `.bak` も普通のファイルになり、リンク先のファイルは書き換わらなかった。

### Zen

公式サイト: <https://zen-browser.app/>

Firefox ベースのブラウザ。

- 細かく設定させていただけそう
- ⌘⇧A の表示が好み

見送った理由は、Chrome ウェブストアの拡張機能を入れられないこと。Zen は Firefox ベースなので、入れられるのは Firefox 用のアドオンだけ。たとえば [Playwright Extension](https://chromewebstore.google.com/detail/playwright-extension/mmlmfjhmonkocbjadbfplnigmagldckm)（Playwright MCP の拡張機能）は Chrome 版しかないので使えない。
