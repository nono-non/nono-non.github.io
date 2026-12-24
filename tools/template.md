---
layout: post
title: "COMPANYNAMEの決算分析してみる"
date: YYYY-MM-DD
image: /images/YYYY-MM-DD-graph1.png
categories: CATEGORY
tags:
  - 日本株
  - 決算分析
excerpt: "ブログの説明を書く"
---


❽本文を書く

<div class="toc-box" markdown="1">

<i data-lucide="receipt-text"></i>CONTENTS
* TOC
{:toc}

</div>

## どんな会社？

{% capture company_name %}
COMPANYNAME
{% endcapture %}

{% capture company_intro %}
〇〇
{% endcapture %}

{% capture company_products %}
〇〇
{% endcapture %}

{% capture company_customers %}
〇〇
{% endcapture %}

{% capture company_profit %}
〇〇
{% endcapture %}

{% capture company_overseas %}
〇〇
{% endcapture %}

{% capture company_topics %}
- 〇〇
- 〇〇
{% endcapture %}

{% include company-card.html %}

## 経営指標まとめ
<iframe src="https://docs.google.com/spreadsheets/d/e/2PACX-1vTz11C-8hDgrrvPOnEmzwZpm5SNrRJV45sEkJ2wL9Y6LzSulQ5dg_Z3SbD4M2x4vP1WBQUHtKqshTWp/pubhtml?gid=0&amp;single=true&amp;widget=true&amp;headers=false&range=A86:K101" width="100%" height="600"></iframe>
<span class="small-text">
出典：COMPANYNAME「有価証券報告書」</span>


### 業績どうなってる？
![業績グラフ](/images/YYYY-MM-DD-graph1.png "業績グラフ")


### 成長率は？
![成長率グラフ](/images/YYYY-MM-DD-graph2.png "成長率グラフ")


### キャッシュフローもチェック
![CFグラフ](/images/YYYY-MM-DD-graph3.png "CFグラフ")


### 財務指標も見てみる
![財務グラフ](/images/YYYY-MM-DD-graph4.png "財務グラフ")


## 株価の評価指標まとめ
<iframe src="https://docs.google.com/spreadsheets/d/e/2PACX-1vR1yisiDY6gQ6B0Zz0WiuQ49qeil7gbvQOFUqTnoROSAE2TReV2XP0DsH4swJUc3dPfCf6seTxXdBK3/pubhtml?gid=0&amp;single=true&amp;widget=true&amp;headers=false&range=A1:K15" width="100%" height="570"></iframe>
<span class="small-text">
出典：COMPANYNAME「有価証券報告書」</span>

### 株価と利益の動きをチェック
![株価と利益のグラフ](/images/YYYY-MM-DD-graph5.png "株価と利益のグラフ")

### 利益から見る株価の評価
![PERとEV/EBITDAのグラフ](/images/YYYY-MM-DD-graph6.png "PERとEV/EBITDAのグラフ")

### 株価と資本効率の関係は？
![資本効率のグラフ](/images/YYYY-MM-DD-graph7.png "資本効率のグラフ")



### 配当はどんな感じ？
![配当のグラフ](/images/YYYY-MM-DD-graph8.png "配当のグラフ")


## で、結局どうなの？

---
{% capture memo %}
〇〇メモ書く

- 売上の成長率
- 営業利益率の変化
- 今後の海外展開
{% endcapture %}

{% include memo-sticky.html memo=memo %}
