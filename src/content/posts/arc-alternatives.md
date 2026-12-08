---
title: Arcブラウザの移行先を求めて
description: Arc で気に入っていた機能を軸に、Ardia、Vivaldi、Chrome、Dia を試して移行先を探した。
date: 2026-12-07
tags: [browser, arc]
emoji: 🧭
draft: true
---

結論: Arc の後継の Dia か、OSS の Ardia が良さそう。

## Arc から移行する理由

Arc は 2026 年 12 月 22 日に終了するとArc の公式アカウントが X で発表した。

<blockquote class="twitter-tweet" data-theme="dark" data-dnt="true">
<p>We've decided to sunset Arc on December 22, 2026.</p>
<a href="https://twitter.com/arcinternet/status/2113301454597640570">@arcinternet の投稿</a>
</blockquote>

同じ投稿によると、Dia に移ると、パスワード、ブックマーク、拡張機能、履歴、Spaces、Folders、Tab Groups を引き継げる。

The Browser Company は 2025 年 5 月に Arc の開発を止めて Dia に注力し、2025 年 9 月には Atlassian が The Browser Company を買収すると発表していた。

<small>参照: [Letter to Arc members 2025](https://browsercompany.substack.com/p/letter-to-arc-members-2025)、[Atlassian のブログ](https://www.atlassian.com/blog/company-news/atlassian-acquires-the-browser-company)</small>

## Arc Browserとは

公式サイト: <https://arc.net/>

Arc は今までのブラウザでの体験をまるっと変えてくれたブラウザである。たとえば、次のような機能がある。

### Arcブラウザの好きポイント

- 複数のプロファイルを 1 つのウィンドウで切り替えられる
- タブ
  - 縦に並べて表示できる
  - タブの表示と非表示を切り替えられる
  - ピン留め（⌘D）
  - ピン留めしたタブ以外を、時間が経つと自動でアーカイブする（Auto Archive）
  - お気に入りのタブ（Favorites）
  - Live Folders: GitHub のプルリクエストを、更新に合わせて自動でタブとして並べるフォルダー。レビューを頼まれたプルリクエストのタブが追加され、マージされると自動で消える。これでタスクを管理していた

<!-- 画像: Arc のサイドバー（Favorites、ピン留めしたタブ、Live Folders） -->

- ⌘T で、画面の真ん中に入力欄がポップアップする
  - 作業を始めるときに視線を動かさなくていい。なぜタブを開くたびに、視線を画面の上端まで持っていかないといけないのか
  - 検索しようかなと思ってやっぱりやめたときに、空のタブが残らない

![Arc で ⌘T を押すと、画面の真ん中に入力欄が開く](./arc-alternatives/arc-command-bar.png)

- Alt-Tab のようなタブの切り替え（Ctrl+Tab）
  - 今のタブと前に見ていたタブを、順に切り替えられる
  - 切り替えるときに、直近の 5 つのタブがプレビュー付きで表示される  
  5 つ以上前のタブを頻繁に見ることはないので、探す時間が短くなる

![Arc で Ctrl+Tab を押すと、直近のタブがプレビュー付きで並ぶ](./arc-alternatives/arc-tab-switcher.png)

自分にとって最高のブラウザ体験は次の 4 つを満たすものだ。

- 視線の動きが最小限
- タブを管理する機能が豊富
- タブを楽に探せる
- ショートカットキーを変更できる

これらの好きポイントを満たすブラウザに移行したい。

## 移行先の候補

Arc の移行先の候補をリスト化するサイト（[arclikes.com](https://arclikes.com/)）が出てくる人気っぷりである。

リストにはないが、[Zigzag](https://zigzagbrowser.com/) というブラウザもあるらしい。

<blockquote class="twitter-tweet" data-theme="dark" data-dnt="true">
<a href="https://twitter.com/matsuu/status/2126941026594222456">@matsuu の投稿</a>
</blockquote>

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
| ⌘T で真ん中に入力欄 | ○ | × | × | ○ |
| Alt-Tab のようなタブの切り替え | ○ | ○ | × | ○ |

### Ardia

公式サイト: <https://ardia.dev/>

Ardia は Arc のサイドバーと Dia の作りを取り入れた、OSS の Chromium ベースのブラウザ。かなり Arc に近い。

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
- RSS に対応している
- Ctrl+Tab で、最近使った順にタブを切り替えられる。切り替えるときの表示は、プレビューが中心の形と、リストとプレビューの形から選べる

![Vivaldi のサイドバー（右）で X を開き、左のタブで検索結果を見ている](./arc-alternatives/vivaldi-sidebar.png)

見送った理由は次の 2 つ。

- 1 つのウィンドウでプロファイルを切り替えられない
- 新しいタブを作ると、入力欄が右上に来てしまう。検索をやめたときに空のタブが残る

<!-- 画像: Vivaldi で新しいタブを開いたときの、右上の入力欄 -->

### Chrome

公式サイト: <https://www.google.com/chrome/>

このご時世、Chrome が安心かなと思ったのだが、やはりかゆいところに手が届かない。縦タブには対応している。

見送った理由は次のとおり。

- 1 つのウィンドウでプロファイルを切り替えられない
- Alt-Tab のようなタブの切り替えができない
- タブの名前を変えられない
- タブを完全には非表示にできず、アイコンが残ってしまう
- タブをグループにまとめるショートカットを変更できない
- 拡張機能で Arc に寄せたタブを追加できるが、元の Chrome のタブを非表示にできないので、タブのバーが 2 つになってしまう
- 新しいタブを作ると、入力欄が上に来てしまう。検索をやめたときに空のタブが残る

### Dia

公式サイト: <https://www.diabrowser.com/>

リリースされた当初にはなかった縦タブが、いつの間にか追加されていた。

Arc の後継とあってサクサク動く。Arc からサクッと移行できるので、試すハードルが低い。Arc の機能に近いものもそろってきている。

- Live Groups: Arc の Live Folders にあたる機能。自分のプルリクエストと、レビューを頼まれたプルリクエストが自動で並ぶ。Arc から移行すると、Live Folders は Live Groups として引き継がれる
- tidy tabs: しばらく触っていないタブが 10 個以上あると、片づけるかを聞いてくる。片づけたタブはアーカイブされる。Arc と違い、片づける前に確認してくる

<!-- 画像: Dia の Live Groups -->

縦タブは、Dia の開発者のポストで紹介されている。

<blockquote class="twitter-tweet" data-theme="dark" data-dnt="true">
<p>Vertical tab option is available today in @diabrowser!</p>
<a href="https://twitter.com/adamstern_/status/1942215020592709773">@adamstern_ の投稿</a>
</blockquote>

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

ただし、次の点に注意が要る。

- パッチを当てた Dia は自分の Mac で署名し直され、hardened runtime が外れる
- 署名用の証明書がキーチェーンに残る
- Dia 本体の自動更新が止まり、代わりに DiaTweaks が新しい Dia を確かめる

dotfiles では DiaTweaks のバージョンを固定し、nix-darwin を反映したときに入るようにした。

OSS ではないことが気にならなければ、こちらでよさそう。

## 最後に

Chrome を Arc に寄せるのはムズかったので、当面は Dia を使っていく。

ブラウザを移行するハメになったりするから Chrome を使っておけばいいじゃん、という声もあると思う。

それでも、既存の UI の制限を受け入れて縛られるくらいなら、新しいものをキャッチアップしたほうが総合的なコストは低いし、手段の引き出しを増やすことにもつながる。だから、たぶんブラウザ探しの旅は止められないと思う。
