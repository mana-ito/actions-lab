# actions-lab

GitHub Actions の動作を体験するためのサンプルリポジトリです。

## ファイル構成

```
actions-lab/
├── src/
│   ├── calculator.js        # サンプルアプリ本体
│   └── calculator.test.js   # Jest テスト
├── package.json
└── .github/
    └── workflows/
        ├── 01-ci.yml        # ① push/PR でテスト実行
        ├── 02-matrix.yml    # ② 複数 Node.js バージョンで並列テスト
        ├── 03-release.yml   # ③ タグを切ると GitHub Release を自動作成
        ├── 04-security.yml  # ④ 依存パッケージの脆弱性スキャン
        └── 05-schedule.yml  # ⑤ 定時・手動実行
```

## セットアップ手順

### 1. GitHubでリポジトリを作成

1. https://github.com/new にアクセス
2. Repository name: `actions-lab`
3. Public を選択（Private でも動作します）
4. "Create repository" をクリック

### 2. このファイル一式を push

```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/<あなたのユーザー名>/actions-lab.git
git push -u origin main
```

---

## 各ワークフローの確認方法

### ① CI（01-ci.yml）

push した瞬間に動きます。

```bash
# 何かコードを変えて push するだけ
echo "// test" >> src/calculator.js
git add . && git commit -m "ci test" && git push
```

→ GitHub の "Actions" タブを開くと "CI" ワークフローが走っているのが見えます。
→ `Actions > CI > 最新の実行 > test > カバレッジを計測` の中に coverage レポートがアーティファクトとして保存されます。

**テストを意図的に失敗させる:**

`calculator.test.js` の中の `expect(add(2, 3)).toBe(5)` を `.toBe(99)` に変えて push
→ ジョブが赤バツになることを確認

### ② マトリックス（02-matrix.yml）

main ブランチへの push で動きます（01-ci.yml と同時に起動します）。

→ Actions タブで "Matrix CI" を選ぶと、`test (18)` `test (20)` `test (22)` の3つが並列に表示されます。

### ③ リリース（03-release.yml）

タグを push したときだけ動きます。

```bash
git tag v1.0.0
git push origin v1.0.0
```

→ Actions タブで "Release" ワークフローが起動
→ `test` → `release` の順に実行される様子が見えます
→ リポジトリの "Releases" ページにリリースが作成されます

**テストを失敗させてリリースをブロックする:**

`calculator.test.js` を壊した状態でタグを push
→ `test` ジョブが失敗し、`release` ジョブが実行されないことを確認

### ④ セキュリティスキャン（04-security.yml）

push 時に自動実行されます。

→ `lodash 4.17.4` に既知の脆弱性があるため npm audit が警告を出します
→ アーティファクトに `audit-report.json` が保存されます

**脆弱性を修正してみる:**

```bash
npm install lodash@latest
git add package.json package-lock.json
git commit -m "fix: update lodash to latest"
git push
```

→ 再度 Actions を確認すると脆弱性の警告が消えます

### ⑤ スケジュール・手動実行（05-schedule.yml）

1. GitHub の Actions タブを開く
2. 左側のリストから "Scheduled Tasks" を選択
3. 右側の "Run workflow" ボタンをクリック
4. 理由を入力して "Run workflow"

→ ジョブが完了したら "Summary" タブに表形式のサマリーが表示されます

---

## 確認チェックリスト

- [ ] push したら Actions タブにジョブが現れる
- [ ] テストを壊したらジョブが赤バツになる
- [ ] マトリックスで 3つのジョブが並列に動く
- [ ] `needs:` のあるジョブが後から実行される
- [ ] タグを切ると Releases ページにリリースが作られる
- [ ] 古い lodash で脆弱性が検出される
- [ ] lodash を更新すると警告が消える
- [ ] 手動実行ボタンで任意のタイミングで実行できる
- [ ] ジョブのサマリーページに結果が表示される
