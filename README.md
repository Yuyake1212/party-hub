# PARTY HUB
友達と集まって、いろいろなミニゲームで遊ぶオンライン・パーティーゲーム。

## 技術
HTML / CSS / JavaScript ES Modules / Firebase Authentication / Cloud Firestore / GitHub Pages

## 初期実装
- [x] レスポンシブなダークテーマのホーム画面
- [x] ゲスト認証・メール/パスワード認証
- [x] ルーム作成・6桁コード参加
- [x] 待機室のリアルタイム表示
- [x] ゲーム投票の保存
- [ ] CPU自動追加・投票締切と同票処理
- [ ] 早押しクイズ・反射神経ゲーム
- [ ] ポイント集計・戦績

## Firebase設定
1. Firebase Consoleで専用プロジェクトを作成。
2. Authenticationで匿名とメール/パスワードを有効化。
3. Firestore Databaseを作成。
4. プロジェクト設定からWebアプリを登録。
5. 表示された設定値を js/firebase.js の config に入力。
6. firestore.rules をFirestoreのルールに貼り付けて公開。

Firebase設定前は画面だけが表示され、認証・ルーム機能は動作しません。
現在のFirestoreルールは初期開発用です。本番公開前にフィールド単位の更新制限を追加します。
