'use strict';

//☆使い方☆//
// 下のDATEに日付とカテゴリー、どのテンプレをコピーしたいかを入力し「node ./tools/new-post.js」コマンドをgitbashに入力すると記事の元が作成される

const DATE = '2026-12-23';
const CATEGORY = 'kabu';
const TEMPLETENAME = "template-fin.md";

//ファイル操作とパスをこのファイル基準にするライブラリを取得
const fs = require("node:fs");
const path = require("node:path");

//nodejsを実行した場所じゃなくて書かれてるスクリプト基準のパスにするパスは引数でどんどん追加していい勝手にくっつけてくれる
const templatePath = path.join(__dirname, TEMPLETENAME);
const newFilePath = path.join(__dirname,"../_posts", `${DATE}-${CATEGORY}.md`);

//テンプレを取得し日付とカテゴリーを追加
const resource = fs.readFileSync(templatePath, "utf8")
.replaceAll("YYYY-MM-DD", DATE)
.replaceAll("CATEGORY" , CATEGORY);

//ファイルを作成してテンプレを転記する
//{ flag: "wx" }はファイルがあるとエラーになる
fs.writeFileSync(newFilePath ,resource,{ flag: "wx" });