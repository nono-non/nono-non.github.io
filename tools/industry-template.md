---
layout: post
title: "COMPANYNAMEの決算分析してみる"
date: YYYY-MM-DD
image: /images/YYYY-MM-DD-graph1.png
categories: CATEGORY
tags:
  - 日本株
  - 業界分析
excerpt: "ブログの説明を書く"
---


❽本文を書く

<div class="toc-box" markdown="1">

<i data-lucide="receipt-text"></i>CONTENTS
* TOC
{:toc}

</div>

## どんな業界？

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

## 100社マップで全体像をつかむ
### 稼ぐ力と割安感（ROE × PBR）
![業績グラフ](/images/YYYY-MM-DD-graph1.png "業績グラフ")

### 儲かり方と伸びしろ（利益率 × 成長率）
![成長率グラフ](/images/YYYY-MM-DD-graph2.png "成長率グラフ")

### 守りと効率のバランス（自己資本比率 × ROE）
![CFグラフ](/images/YYYY-MM-DD-graph3.png "CFグラフ")

### 還元の本気度（配当性向 × 配当利回り）
![財務グラフ](/images/YYYY-MM-DD-graph4.png "財務グラフ")

### 利回りから見る目線（PBR × 配当利回り）
![株価と利益のグラフ](/images/YYYY-MM-DD-graph5.png "株価と利益のグラフ")

### 期待値とスピード感（成長率 × PER）
![PERとEV/EBITDAのグラフ](/images/YYYY-MM-DD-graph6.png "PERとEV/EBITDAのグラフ")

## 業界全体のざっくりした特徴
## 次に個別で見てみたい会社

---
{% capture memo %}
〇〇メモ書く

- 売上の成長率
- 営業利益率の変化
- 今後の海外展開
{% endcapture %}

{% include memo-sticky.html memo=memo %}
