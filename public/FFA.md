---
title: ニューラルネットワークの新しい学習方法
tags:
  - NN
  - FFA
  - classfication
private: false
updated_at: ''
id: null
organization_url_name: null
slide: false
ignorePublish: false
---
# はじめに
今現在LLM(Chat GPTやGminiなどの技術)などでよく使われているニューラルネットワークはBP(Back Propagation)という技術で学習されています。

まず、ニューラルネットワークは、情報が入力されてから、色々な数式で変形され、出力されます。
その出力結果と正解データを比較してどうやったら正解データに結びつくのかを出力結果から入力側の数式に向かってパラメータを更新することをBPと言います。

今回紹介するこちらの論文では、このBPの学習方法は、人間の脳とは違う形式で学習されているということで、より人間の脳と近い学習法で学習できないかということを提案しています。

[The Forward-Forward Algorithm: Some Preliminary Investigations](https://arxiv.org/pdf/2212.13345)

このGeoffrey Hinton氏はDeep Learningを世に広めた偉大な先生らしいです(自分調べなので、この辺りはよくわかってないです。こういう歴史も今後知っていきたいですね)

# なぜBPからFFAを研究するに至ったか
これは、論文中というよりかは、個人的意見ですが、AIとは人間の脳構造を模倣して作りたいという事があります。
現代のAIは、電力的問題が山積みです。人間の脳とはほとんどエネルギーが必要ではないのに、色々考えたり、記憶したりできたりします。これを応用して省エネなAIを作っていきたいというのがこういう新しいNNの元となっている考え方だと個人的には考えています。
これ以外にもSNN(Spiking Neural Network)とかもそれに当たります。

